# Publication rights — Dr. Ibrahim El-Sayed

Owner-authored original material uses the owner identity by default:
`Dr. Ibrahim El-Sayed`, `https://dribrahimsu1ie.github.io/`, current year, and all rights reserved.
Third-party authors keep their own authorship and rights. Do not attribute a
third-party work to the website owner simply because it is hosted here.
A watermark is attribution, not copy prevention.

## Page and component policy

Include the common `site-identity.js` before publishing any new HTML page
(or load it through the existing portfolio analytics script).
For an original article, the default `owner` applies. For a guest article,
set the actual author in the byline and meta author, and add in the head:

    <meta name="portfolio-attribution" content="site-only">

Do not copy an owner-authored article template with the old author still in
its body or footer. `site-only` adds website publisher identity without an
owner authorship claim. For a fully exempt page, use `preserve`.

Individual third-party components of an otherwise original page:
    
    <figure data-portfolio-attribution="site-only">...</figure>
    <section data-portfolio-attribution="preserve">...</section>

Set `data-portfolio-image` on an original image's container and
`data-portfolio-attribution="owner"` only when authorship is confirmed.
Generic figures of uncertain provenance get publisher credit only.
New custom chart containers: add `data-portfolio-visual`.
Apply `data-portfolio-article` to custom article containers.

Generated CSV downloads: prepend
`window.portfolioAttribution.csvRows(downloadButton)` to the existing report
rows. This respects the page or component's attribution mode. Do not change
the analytical values or formulas to add attribution.

## Downloadable files

GitHub Pages is static. CSS watermarks do not modify the bytes of a linked
file. Before uploading or linking a new PDF/image/report, create and inspect a
publication derivative locally. **Upload only the approved derivative** to
the public repository: never upload confidential source data or unbranded
originals intended to remain private. Files designated by Dr. Ibrahim as
exceptions use site-only or preserve mode explicitly.

    pip install pymupdf pillow openpyxl
    python tools/brand_downloads.py private/report.pdf downloads/report.pdf
    python tools/brand_downloads.py private/guest.pdf downloads/guest.pdf --mode site-only
    python tools/brand_downloads.py private/exempt.pdf downloads/exempt.pdf --mode preserve

PDF (plain, unsigned, unencrypted), PNG/JPEG/WebP, UTF-8 report CSV, and simple
XLSX are supported. PDFs and images embed a name/site mark plus a legible
footer; CSV adds report metadata rows without changing original records;
simple Excel adds a Publication Rights sheet and printed footers, with an
existing-cell/formula integrity check. Preserve mode produces an exact
byte-for-byte copy. Complex spreadsheets (charts, pivots, macros etc.), signed
or interactive PDFs, and other unsupported formats are not automatically
rewritten: arrange and approve a format-specific derivative (for example a
branded PDF) before linking them. This avoids losing content or formulas.

Test every new or updated page at mobile and desktop widths, including dynamic
calculations, download contents, link exceptions and print layout.
