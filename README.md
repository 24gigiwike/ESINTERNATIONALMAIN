V1 of ESI
ESINTERNATIONAL


Font Family used for header and section is Manrope
Font Family used for paragraph , body is DmSans

Font Family user 


font-family: "Manrope", sans-serif;
font-family: "DM Sans", sans-serif;

https://fonts.google.com/share?selection.family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000|Manrope:wght@200..800


## All Photos gallery

The gallery at `gallery.html` reads its ordered photo list from `gallery-catalog.json`. After uploading images to the `esgallery/` folder in the `broadbrand-client-media` R2 bucket, regenerate the catalogue with:

```powershell
python scripts\generate-gallery-catalogue.py
```

The generator loads `CLOUDFLARE_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, and `R2_SECRET_ACCESS_KEY` from the root `.env` file (existing process environment variables take precedence). It makes read-only object-list requests for `broadbrand-client-media/esgallery/`, and writes the catalogue locally. It uses the confirmed public image base URL `https://media.broadbrand.com.ng/esgallery/`. Do not put R2 credentials in frontend files or commit them.

Catalogue entries preserve original filename and extension case, and include supported `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, and `.avif` images named `<year>-<number>` or in the legacy `es<number>-<year>` format. They are ordered by descending year and ascending numeric identifier. Captions are not generated or displayed.


