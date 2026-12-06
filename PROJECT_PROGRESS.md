# TOOLMATE – Project Progress
Last updated: 6 December 2026

## Status of deployment
- Phase 1 site (5 tools) is live at https://korvyraapparelslimited-cmyk.github.io/toolmate/ (reported by the owner).
- **Phase 2 (this package) is NOT yet deployed.** I do not have authorised access to the GitHub repository, so I could not upload it or check the live site after upload. The owner must upload the files (see below).

## Completed
### Phase 1 – tools 1–5 (unchanged)
- [x] Word counter, Age calculator, EMI calculator, Percentage calculator, Text case converter

### Phase 2 – tools 6–10 (built and tested locally)
- [x] 6. QR code generator – own encoder, no internet needed. Up to 213 bytes (Hindi letters use 3 bytes each). PNG download, 3 sizes.
- [x] 7. Image compressor – JPG/PNG/WebP in, JPG out. Quality choice, optional maximum width, many files at once.
- [x] 8. Image to PDF – many images, reorder/remove, A4-fitted or same-size pages.
- [x] 9. PDF merger – many PDFs, reorder/remove, clear message for damaged or password-protected files.
- [x] 10. YouTube thumbnail resizer – 1280×720 JPG, crop-to-fill or fit with background colour, kept under 2 MB.
- [x] Hindi / English switch covers all 10 tools; mobile layout and dark mode kept.
- [x] Everything runs in the visitor's browser. No files are uploaded anywhere.
- [x] Works on GitHub Pages: only plain files with relative paths.

## Testing done (automated, Chromium browser, 390 px phone width)
- QR: 700 random texts (English, symbols, Hindi, 1–213 bytes, versions 1–10) all decoded back correctly with OpenCV's QR decoder. The "standard" OpenCV detector missed about 4.6% of images that the second decoder read fine, so that is a detector limitation, not a code error.
- Compressor, Image to PDF, PDF merger, YouTube resizer: outputs opened and checked (file size, page count and order, page size, 1280×720, background colour, error messages).
- Tools 1–5 re-tested: still work. Language switch tested both ways. No horizontal scrolling on phone width. No browser errors.
- NOT tested: real phones, Safari, Firefox, very large files (e.g. 100+ MB PDFs), phone QR-scanner apps. Please try a QR code with your own phone camera.

## Known limits
- Password-protected PDFs cannot be merged.
- QR codes: error-correction level M, up to 213 bytes (enough for normal links).
- Very large images are scaled down to 4000 px on the long side in Image to PDF.
- Status messages already on screen stay in the old language until you press the tool button again.
- Browser-language of the "Choose files" button follows the visitor's browser, not the Hindi/English switch.

## Files in the package
- `index.html` (site), `js/qr.js`, `js/tools2.js` (new tools), `lib/pdf-lib.min.js` (PDF library, MIT licence, file `lib/pdf-lib-LICENSE.md`), `.nojekyll`

## Remaining (owner actions)
- [ ] Upload the package to the repository root (keep the folder structure: `js/` and `lib/` must stay as folders)
- [ ] Open the live site and try each of the 10 tools once
- [ ] Scan a generated QR code with your phone

## Not started (next phase)
- Separate pages per tool, SEO text, custom domain, analytics, ads/monetisation, more tools
