# sabiqm7.github.io

Research portfolio of Sabiq Muhtadi. Plain HTML, CSS and JavaScript: no build step, no Jekyll theme.

## Files

| Path | What it is |
|---|---|
| `index.html` | Home page: research summary, techniques, publications, expertise, experience, contact |
| `giani.html`, `deep-dopio.html`, `tilted-arf.html`, `breast-ultrasound.html` | One page per project |
| `assets/js/pubs.js` | Every publication, patent and presentation, as a list of entries |
| `assets/js/anim.js` | The hero tissue animation and the four technique animations |
| `assets/css/site.css`, `assets/css/pages.css` | Styles (colours and fonts are at the top of `site.css`) |
| `assets/img/` | Headshot |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Publish on GitHub Pages

1. In the `sabiqm7/sabiqm7.github.io` repository, delete the old files (`README.md`, `_config.yml` and anything else from the orderedlist theme).
2. Upload everything in this folder to the root of the repository, keeping the folder structure, including `.nojekyll`.
   On github.com: **Add file › Upload files**, drag the contents of this folder in, and commit.
   With git: copy the contents into your local clone, then `git add -A && git commit -m "New portfolio site" && git push`.
3. In **Settings › Pages**, set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. The site appears at https://sabiqm7.github.io/ within a minute or two.

## Common edits

**Add a paper or talk.** Open `assets/js/pubs.js`, copy an existing entry in the right section and edit it.
`project` links the entry to a project page (`giani`, `dopio`, `tilt` or `breast`); leave it out for other work.

**A manuscript gets accepted.** Manuscripts under review are kept, hidden, in a comment block in `pubs.js`. Move the entry out of the comment, change `type: 'review'` to `type: 'journal'`, and add `venue`, `details` and a DOI link.
You may also want to add a tag for it in the matching row of `index.html` and in the project page's tags.

**Change a number or sentence.** Text lives directly in the HTML files.

**Add a figure to a project page.** Put a `.webp`, `.png` or `.jpg` in `assets/img/` and add
`<figure><img src="assets/img/NAME.webp" alt="what it shows"><figcaption>Caption.</figcaption></figure>` inside a section.
The figures cropped from your talks for version 1 are in the `site-unused-figures` folder next to this one.

## Notes

- The animations are schematic illustrations of each method, not measured data.
- Publisher PDFs are linked by DOI, not hosted. Open-access papers (IEEE OJ-UFFC, CMMM) can be linked directly if you prefer.
- Preview locally with `python -m http.server` in this folder, then open http://localhost:8000.
