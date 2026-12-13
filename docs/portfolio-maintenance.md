# Portfolio maintenance and validation

The homepage introduces two audience paths: `/research/` for academic hiring and `/software/` for software and data roles. Both link to shared projects, experience, and contact information. Project pages live under `/projects/` and use the Problem / My role / Approach / Result format.

## Editing content

- Edit `index.html`, `research.md`, and `software.md` for the audience pages.
- Edit `projects/*.md` for case studies. Keep individual and collaborative contributions distinct, and link evidence for technical claims.
- Academic CV and industry résumé downloads use the existing `jpdeleon/cv` publication branch. Their contents remain maintained in that repository.
- Keep future research directions distinct from completed results. Only list published papers in the selected publications section; confirm any draft status before restoring it.
- Use Google Scholar for changing bibliometric totals unless a verified snapshot and its date are available. The redesign removes undated totals rather than assigning them a new date.
- Add real outputs or accurately labeled workflow diagrams. Asset provenance is recorded in `img/projects/README.md`.
- Image-processing work remains in the experience summary. It can become a future case study when shareable output and evidence of the individual contribution are available.

## Build and check

With the repository's locked dependencies installed:

```sh
bundle exec jekyll build
python3 scripts/check_portfolio.py _site
```

The standard-library Python check covers the eight portfolio pages and six existing resource routes. It checks local links, fragments, image alternatives, heading counts, canonical URLs, and consistent search/sharing descriptions. It does not attempt to validate the contents of external sites or all historical blog/course links.

The local review environment had existing Jekyll gems but missing native extensions in the full Bundler environment. Validation used the pinned Jekyll 3.7.4 with `JEKYLL_NO_BUNDLER_REQUIRE=true`, the existing gem path, and the configured paginate/sitemap plugins. This exercises Jekyll rendering but does not establish that `bundle install` or the full GitHub Pages dependency bundle succeeds. No dependency lockfile changes are included.

## Review performed on 2026-12-13

- Jekyll build and the generated-site checker passed.
- Chrome checked the homepage, audience pages, CV, publications, and three case studies at 1440, 768, and 390 CSS pixels. No horizontal overflow or broken images were found.
- Keyboard checks cover the skip link and its focus target, visible focus styling, and mobile navigation to the software audience page.
- Academic CV and résumé PDFs, quicklook documentation and tests, all three project repositories, and the Congress book returned HTTP 200.
- The three selected ADS paper endpoints returned HTTP 202. This confirms a response but does not validate the rendered abstract pages.
- Source whitespace checks passed. The original checkout's notebook changes were left untouched.

## Merge order

1. `portfolio/01-audience-pages` into `master`.
2. `portfolio/02-project-case-studies` after the first PR; retarget its base to `master` when appropriate.
3. `portfolio/03-cleanup-validation` after the second PR; retarget its base to `master` when appropriate.

The PRs are drafts for review. Merging into the site's publishing branch may trigger the existing GitHub Pages publishing configuration; opening these PRs does not merge or deploy them.
