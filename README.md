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
