# Jerome de Leon — personal website

Portfolio: https://jpdeleon.github.io

The Jekyll site includes dedicated [astronomy research](research.md) and [software/data](software.md) paths, shared [project case studies](projects/), and academic CV and industry résumé links.

Build with the locked dependencies and validate the generated portfolio:

```sh
bundle exec jekyll build
python3 scripts/check_portfolio.py _site
```

See [portfolio maintenance and validation](docs/portfolio-maintenance.md) for editing guidance, validation scope, and local build limitations.
