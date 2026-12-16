# personal website

Check it out @ https://jpdeleon.github.io

## Local preview

Needs Ruby 3.3 (the version GitHub Pages uses): `brew install ruby@3.3`, then

```sh
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

Publications (`_data/pubs.json`) are synced daily from [jpdeleon/cv](https://github.com/jpdeleon/cv)
by `.github/workflows/publications.yml`. Talks and outreach live in `_data/outreach.yml`.

The Jekyll site includes dedicated [astronomy research](research.md) and [software/data](software.md) paths, shared [project case studies](projects/), and academic CV and industry résumé links.

Build with the locked dependencies and validate the generated portfolio:

```sh
bundle exec jekyll build
python3 scripts/check_portfolio.py _site
```

See [portfolio maintenance and validation](docs/portfolio-maintenance.md) for editing guidance, validation scope, and local build limitations.
