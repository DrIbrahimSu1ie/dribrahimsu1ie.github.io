# Publication rights — Dr. Ibrahim El-Sayed

Owner-authored content uses Dr. Ibrahim El-Sayed, the website address
`https://dribrahimsu1ie.github.io/` on a distinct line below the name, and the
current copyright year. Existing guest authors keep their own authorship and
rights. Watermarks establish attribution, not absolute copy protection.

## Binding release policy (owner instruction, 27 December 2026)

Public downloads of reports, data, CSV, Excel, PDF, source packages, chart
images and other exportable materials are closed by default. Do not publish
or enable any export without Dr. Ibrahim El-Sayed's specific personal approval.
Keep approval records outside this public repository. Approved files should
be delivered privately to the authorized recipient rather than exposed at a
guessable public URL. Do not implement an unlock query parameter or a shared
client-side password. GitHub Pages is static and cannot enforce per-recipient
authorization on public URLs; browser saves, screenshots and copied source
cannot be fully prevented. Do not store sensitive files or subscriber data here.
The in-site print option is also closed.

## Page and component policy

Include the latest shared `site-identity.js` and `site-updates.js` policy
(on existing pages, the identity script loads the updates script). New custom
chart containers: add `data-portfolio-visual`; new custom article containers:
add `data-portfolio-article`. Do not alter approved calculations for branding.

For a guest article, include the actual author in the byline and meta author,
and use `<meta name="portfolio-attribution" content="site-only">` in the head.
For an explicitly exempt page, use `preserve` only after owner approval.
Individual components can specify `data-portfolio-attribution="site-only"`
or `data-portfolio-attribution="preserve"`. Mark original image containers
`data-portfolio-image` and `data-portfolio-attribution="owner"` only when
authorship is confirmed; generic figures with uncertain provenance receive
publisher credit, not an owner authorship claim.

For specifically approved private downloadable derivatives only, use the
format-appropriate watermarking procedure (e.g. the existing
`tools/brand_downloads.py`), verify original data and formulas, and retain
the original privately. Never place authorized private files in the public
repository. Complex spreadsheets, signed PDFs or unsupported formats
require a format-specific verification and approval.

## Announcements and email registration

Maintain the shared announcement array in `site-updates.js`; the mailing list
is the first item. Announce registration only after the private form is
successfully connected and tested. Do not store email addresses in GitHub,
analytics events, or browser local storage. Use opt-in consent, a method to
unsubscribe, and no promise of a periodic newsletter. Do not send campaigns
without owner approval.

Test new pages at mobile and desktop widths, including dynamic calculations,
download restrictions, guest attribution, and ticker accessibility.
