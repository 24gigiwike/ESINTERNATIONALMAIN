import importlib.util
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path


SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "generate-gallery-catalogue.py"
SPEC = importlib.util.spec_from_file_location("generate_gallery_catalogue", SCRIPT)
CATALOGUE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(CATALOGUE)


class CatalogueTests(unittest.TestCase):
    def test_parses_namespaced_r2_listing_pages_and_pagination(self):
        page = ET.fromstring(
            '<ListBucketResult xmlns="http://s3.amazonaws.com/doc/2006-03-01/">'
            "<Contents><Key>esgallery/es1-2026.JPG</Key></Contents>"
            "<IsTruncated>true</IsTruncated>"
            "<NextContinuationToken>next-page-token</NextContinuationToken>"
            "</ListBucketResult>"
        )

        self.assertEqual(
            CATALOGUE._parse_list_page(page),
            (["esgallery/es1-2026.JPG"], True, "next-page-token"),
        )

    def test_loads_root_env_values_without_overriding_existing_environment(self):
        with tempfile.TemporaryDirectory() as directory:
            env_path = Path(directory) / ".env"
            env_path.write_text(
                "CLOUDFLARE_ACCOUNT_ID=file-account\n"
                "R2_ACCESS_KEY_ID='file-access-key'\n"
                "R2_SECRET_ACCESS_KEY=file-secret-key\n",
                encoding="utf-8",
            )
            environment = {"CLOUDFLARE_ACCOUNT_ID": "process-account"}

            CATALOGUE.load_env_file(env_path, environment)

        self.assertEqual(environment["CLOUDFLARE_ACCOUNT_ID"], "process-account")
        self.assertEqual(environment["R2_ACCESS_KEY_ID"], "file-access-key")
        self.assertEqual(environment["R2_SECRET_ACCESS_KEY"], "file-secret-key")

    def test_parses_both_filename_formats_and_sorts_years_and_numbers(self):
        catalogue = CATALOGUE.catalogue_from_keys(
            [
                "esgallery/2025-10.jpg",
                "esgallery/2026-2.JPG",
                "esgallery/2026-1.JPG",
                "esgallery/2022-1.jpeg",
                "esgallery/2021-0.jpg",
                "esgallery/es1-2024.jpg",
                "esgallery/notes.txt",
                "elsewhere/2027-1.jpg",
            ]
        )

        self.assertEqual(
            [(photo["year"], photo["image_number"]) for photo in catalogue],
            [(2026, 1), (2026, 2), (2025, 10), (2024, 1), (2022, 1), (2021, 0)],
        )
        self.assertEqual(catalogue[0]["filename"], "2026-1.JPG")
        self.assertEqual(
            catalogue[0]["url"],
            "https://media.broadbrand.com.ng/esgallery/2026-1.JPG",
        )
        self.assertNotIn("alt", catalogue[0])

    def test_reports_supported_images_with_unrecognized_names(self):
        self.assertEqual(
            CATALOGUE.unsupported_image_keys(
                [
                    "esgallery/2026-1.jpg",
                    "esgallery/new-photo.PNG",
                    "esgallery/notes.txt",
                    "esgallery/nested/2025-1.jpg",
                ]
            ),
            ["esgallery/new-photo.PNG", "esgallery/nested/2025-1.jpg"],
        )


if __name__ == "__main__":
    unittest.main()
