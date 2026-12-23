# Pluria Labs site

Static site for GitHub Pages, served at https://plurialabs.com/. No framework and no
external requests: plain HTML, one stylesheet (`assets/site.css`) and a few lines of optional
JavaScript (`assets/site.js`).

## Layout

| Path | What it is |
| --- | --- |
| `src/pages/` | The hand-written pages (a few header lines, `---`, then the body HTML) |
| `src/jsonld/` | Structured data for search engines |
| `src/themes/` | Example themes (copied from the app repo's `Examples/Themes`), zipped into `pilcrow/assets/themes/` for the Themes page |
| `Scripts/build.py` | Builds everything below from `src/` and the privacy policies |
| `index.html`, `pilcrow/`, `polylogue/`, `pickybits/`, `404.html` | Build output. Commit it; Pages serves it as it is |
| `pilcrow/privacy.html`, `pilcrow/privacy/<lang>.html` | The privacy policy in 23 languages, built from the Policies repo |
| `pilcrow/guide/` | The User Guide: a home page plus one page per chapter, built from `Documentation/User Guide.md` in the app repo (read only) |
| `assets/guide-index.json`, `assets/guide.js` | The guide's search index (built) and its search script |
| `pilcrow/assets/` | Icons, social image, banner and the app screenshots |
| `pilcrow/roadmap.html` | Built from the round files in `PluriaLabs/Support` (`Pilcrow/Roadmaps/`), the same ones the app reads. Rebuild after changing a round (`--roadmaps DIR` to name the folder) |
| `.nojekyll` | Tells Pages to skip Jekyll |

## Polylogue

| Path | What it is |
| --- | --- |
| `src/pages/polylogue/` | Overview, Features and Support |
| `src/guide-polylogue/` | The Polylogue User Guide (Markdown, same headings as Pilcrow's) |
| `Polylogue/privacy-policy.md` in `PluriaLabs/Policies-and-Licenses` | The privacy policy, English only. `--policies` names Pilcrow's folder; Polylogue's is found beside it |
| `polylogue/assets/` | Icons and screenshots. The Simulator cannot run Apple Translation, so these come from a scratch copy of the app (demo account, with the Hungarian sample swapped for French) whose translation cache was filled with Apple on-device translations made on a Mac |
| `polylogue/` (HTML), `assets/polylogue-guide-index.json` | Build output |

Before Polylogue's launch: add the App Store link, set the policy's effective date, and update the
"not in the app yet" wording about support and voting once it ships.

## PickyBits

| Path | What it is |
| --- | --- |
| `src/pages/pickybits/` | Overview, Features and Support |
| `src/guide-pickybits/` | The PickyBits User Guide (Markdown, same headings as Pilcrow's) |
| `PickyBits/privacy-policy.md` in `PluriaLabs/Policies-and-Licenses` | The privacy policy, English only |
| `pickybits/assets/` | Icons, and iPad Simulator screenshots of the app with a PNG open |
| `pickybits/` (HTML), `assets/pickybits-guide-index.json` | Build output |

Before PickyBits' launch: add the App Store link, set the policy's effective date, and check the guide against the
released app.

## Edit and rebuild

```bash
python3 -I Scripts/build.py                                  # default paths under ~/Projects
python3 -I Scripts/build.py --policies DIR --guide FILE      # or name the sources
python3 -m http.server 8000                      # preview at http://localhost:8000
```

Do not edit the generated `.html` files at the top level or under `pilcrow/`; edit `src/` and
rebuild. The privacy pages are generated from `PluriaLabs/Policies-and-Licenses` and the User Guide from the
app repo's `Documentation/User Guide.md`, so change the text there and rebuild here. Parts and
chapters are taken from the guide's `# Part …` and `# Chapter N: …` headings.

## Before the App Store launch

- Replace the two "Coming soon to the App Store" buttons in `src/pages/pilcrow/index.html` with the
  App Store link, and drop "coming" from the closing section.
- Rebuild after the privacy policy's effective date is updated in the Policies repo.

## Publishing

GitHub Pages ▸ Deploy from branch ▸ `main` / root.
