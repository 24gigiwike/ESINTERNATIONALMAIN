#!/usr/bin/env python3
"""List ES gallery objects from R2 and write the public gallery catalogue."""

import hashlib
import hmac
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

BUCKET = "broadbrand-client-media"
PREFIX = "esgallery/"
PUBLIC_IMAGE_BASE = "https://media.broadbrand.com.ng/esgallery/"
SUPPORTED_EXTENSIONS = {"jpg", "jpeg", "png", "webp", "gif", "avif"}
YEAR_FIRST_FILENAME_PATTERN = re.compile(
    r"^(?P<year>\d{4})-(?P<image_number>\d+)\.(?P<extension>jpe?g|png|webp|gif|avif)$",
    re.IGNORECASE,
)
LEGACY_FILENAME_PATTERN = re.compile(
    r"^es(?P<image_number>\d+)-(?P<year>\d{4})\.(?P<extension>jpe?g|png|webp|gif|avif)$",
    re.IGNORECASE,
)
OUTPUT_PATH = Path(__file__).resolve().parents[1] / "gallery-catalog.json"


def load_env_file(env_path, environ):
    if not env_path.exists():
        return
    for line_number, raw_line in enumerate(env_path.read_text(encoding="utf-8").splitlines(), start=1):
        line = raw_line.strip()
        if not line or line.startswith("#"):
            continue
        name, separator, value = line.partition("=")
        name = name.strip()
        if not separator or not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", name):
            raise ValueError("Invalid entry in root .env file on line " + str(line_number) + ".")
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in ("'", '"'):
            value = value[1:-1]
        if not environ.get(name):
            environ[name] = value


def load_root_env():
    load_env_file(Path(__file__).resolve().parents[1] / ".env", os.environ)


def _signing_key(secret_key, date_stamp):
    def sign(key, message):
        return hmac.new(key, message.encode("utf-8"), hashlib.sha256).digest()

    date_key = sign(("AWS4" + secret_key).encode("utf-8"), date_stamp)
    region_key = sign(date_key, "auto")
    service_key = sign(region_key, "s3")
    return sign(service_key, "aws4_request")


def _list_page(endpoint, bucket, prefix, continuation_token, access_key, secret_key, account_id):
    now = datetime.now(timezone.utc)
    date_stamp = now.strftime("%Y%m%d")
    amz_date = now.strftime("%Y%m%dT%H%M%SZ")
    query = [("list-type", "2"), ("prefix", prefix)]
    if continuation_token:
        query.append(("continuation-token", continuation_token))
    query.sort()
    canonical_query = "&".join(
        urllib.parse.quote(key, safe="-_.~") + "=" + urllib.parse.quote(value, safe="-_.~")
        for key, value in query
    )
    host = account_id + ".r2.cloudflarestorage.com"
    canonical_uri = "/" + urllib.parse.quote(bucket, safe="-_.~")
    payload_hash = hashlib.sha256(b"").hexdigest()
    canonical_headers = (
        "host:" + host + "\n"
        + "x-amz-content-sha256:" + payload_hash + "\n"
        + "x-amz-date:" + amz_date + "\n"
    )
    signed_headers = "host;x-amz-content-sha256;x-amz-date"
    canonical_request = "\n".join(
        ["GET", canonical_uri, canonical_query, canonical_headers, signed_headers, payload_hash]
    )
    scope = date_stamp + "/auto/s3/aws4_request"
    string_to_sign = "\n".join(
        [
            "AWS4-HMAC-SHA256",
            amz_date,
            scope,
            hashlib.sha256(canonical_request.encode("utf-8")).hexdigest(),
        ]
    )
    signature = hmac.new(
        _signing_key(secret_key, date_stamp),
        string_to_sign.encode("utf-8"),
        hashlib.sha256,
    ).hexdigest()
    authorization = (
        "AWS4-HMAC-SHA256 Credential="
        + access_key
        + "/"
        + scope
        + ", SignedHeaders="
        + signed_headers
        + ", Signature="
        + signature
    )
    url = endpoint + canonical_uri + "?" + canonical_query
    request = urllib.request.Request(
        url,
        headers={
            "Host": host,
            "x-amz-content-sha256": payload_hash,
            "x-amz-date": amz_date,
            "Authorization": authorization,
        },
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        return ET.fromstring(response.read())


def _children_named(element, name):
    return [child for child in element if child.tag.rsplit("}", 1)[-1] == name]


def _child_text(element, name):
    children = _children_named(element, name)
    return children[0].text if children else None


def _parse_list_page(page):
    keys = []
    for contents in _children_named(page, "Contents"):
        key = _child_text(contents, "Key")
        if key:
            keys.append(key)
    return keys, _child_text(page, "IsTruncated") == "true", _child_text(page, "NextContinuationToken")


def list_gallery_keys(account_id, access_key, secret_key):
    endpoint = "https://" + account_id + ".r2.cloudflarestorage.com"
    keys = []
    continuation_token = None
    while True:
        page = _list_page(
            endpoint,
            BUCKET,
            PREFIX,
            continuation_token,
            access_key,
            secret_key,
            account_id,
        )
        page_keys, is_truncated, next_token = _parse_list_page(page)
        keys.extend(page_keys)
        if not is_truncated:
            return keys
        continuation_token = next_token
        if not continuation_token:
            raise RuntimeError("R2 reported a truncated object list without a continuation token.")


def catalogue_from_keys(keys, public_image_base=PUBLIC_IMAGE_BASE):
    base_url = public_image_base.rstrip("/")
    parsed_base_url = urllib.parse.urlsplit(base_url)
    if parsed_base_url.scheme != "https" or not parsed_base_url.netloc:
        raise ValueError("ES_GALLERY_PUBLIC_BASE_URL must be an HTTPS URL prefix.")
    photos = []
    for key in keys:
        if not key.startswith(PREFIX):
            continue
        filename = key[len(PREFIX):]
        if "/" in filename:
            continue
        match = YEAR_FIRST_FILENAME_PATTERN.fullmatch(filename) or LEGACY_FILENAME_PATTERN.fullmatch(filename)
        if not match:
            continue
        image_number = int(match.group("image_number"))
        year = int(match.group("year"))
        photos.append(
            {
                "url": base_url + "/" + urllib.parse.quote(filename, safe="-_.~"),
                "filename": filename,
                "year": year,
                "image_number": image_number,
            }
        )
    return sorted(photos, key=lambda photo: (-photo["year"], photo["image_number"], photo["filename"]))


def unsupported_image_keys(keys):
    unsupported = []
    for key in keys:
        if not key.startswith(PREFIX):
            continue
        filename = key[len(PREFIX):]
        extension = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
        if extension in SUPPORTED_EXTENSIONS and not (
            YEAR_FIRST_FILENAME_PATTERN.fullmatch(filename)
            or LEGACY_FILENAME_PATTERN.fullmatch(filename)
        ):
            unsupported.append(key)
    return unsupported


def main():
    try:
        load_root_env()
    except (OSError, ValueError) as error:
        print("Could not load root .env configuration: " + str(error), file=sys.stderr)
        return 1

    account_id = os.environ.get("CLOUDFLARE_ACCOUNT_ID", "").strip()
    access_key = os.environ.get("R2_ACCESS_KEY_ID", "").strip()
    secret_key = os.environ.get("R2_SECRET_ACCESS_KEY", "").strip()
    missing = [
        name
        for name, value in (
            ("CLOUDFLARE_ACCOUNT_ID", account_id),
            ("R2_ACCESS_KEY_ID", access_key),
            ("R2_SECRET_ACCESS_KEY", secret_key),
        )
        if not value
    ]
    if missing:
        print("Missing required environment variables: " + ", ".join(missing), file=sys.stderr)
        return 2

    try:
        keys = list_gallery_keys(account_id, access_key, secret_key)
        photos = catalogue_from_keys(keys)
        unsupported = unsupported_image_keys(keys)
        OUTPUT_PATH.write_text(json.dumps(photos, indent=2) + "\n", encoding="utf-8")
    except (OSError, urllib.error.URLError, ET.ParseError, RuntimeError, ValueError) as error:
        print("Could not generate the gallery catalogue: " + str(error), file=sys.stderr)
        return 1

    print(
        "Discovered "
        + str(len(photos) + len(unsupported))
        + " supported image files; generated "
        + str(len(photos))
        + " catalogue entries."
    )
    if unsupported:
        print("Could not include these supported image files:")
        for key in unsupported:
            print("  " + key)
    print("Wrote catalogue to " + str(OUTPUT_PATH))
    return 0


if __name__ == "__main__":
    sys.exit(main())
