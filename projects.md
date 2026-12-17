---
layout: page
title: Projects
subtitle: Research software and side projects
comments: false
---

## Research software

Read the case studies for [quicklook](/projects/quicklook/) and [muscatdb](/projects/muscatdb/).

### quicklook: finding planets in TESS light curves

**Problem:** checking whether a star hosts a transiting planet means downloading its light curve, removing stellar variability, and searching for periodic dips, which is slow to do by hand for thousands of targets.

**What it does:** give [quicklook](https://github.com/jpdeleon/quicklook) a target name and it downloads the TESS light curve, measures the star's rotation period, searches for transits with Transit Least Squares, and produces a one-page diagnostic figure. It also searches for single transits, transit-timing and transit-shape variations, and circumbinary planets, and runs as a command-line tool, in batch mode, or as a web app.

[Docs](https://quicklook.readthedocs.io/en/latest/) &middot; [Code](https://github.com/jpdeleon/quicklook) &middot; [PyPI](https://pypi.org/project/quicklook-package/)

---

### muscatdb: from telescope to transit fit

**Problem:** the MuSCAT cameras on telescopes in Japan, Spain, Hawaii and Australia produce multi-band light curves around the clock, and scheduling, reducing and fitting them by hand does not scale.

**What it does:** [muscatdb](https://muscat-team.github.io/muscatdb/) is a web-based, closed-loop workflow. It keeps every observation in a central database, runs reproducible photometry, transit and transit-timing fits, and schedules new observations on the Las Cumbres Observatory network. Every analysis view has a shareable link, so collaborators can review and reproduce results.

[Docs](https://muscat-team.github.io/muscatdb/) &middot; [Code](https://github.com/muscat-team/muscatdb)

---

## Side projects


### Mapping Philippine public works with satellite imagery

[Tulay Pinoy](https://tulaypinoy.ph/) inspired me to build this map. I used open data from [BetterGov](https://bettergov.ph/) to expand the range of public works projects it covers.

<a href="https://jpdeleon.github.io/ghostwatch/map/" target="_blank" rel="noopener">
  <img src="https://jpdeleon.github.io/ghostwatch/opengraph-image.png" alt="Map of Philippine public works projects checked against Sentinel-2 satellite imagery" width="1200" height="630" loading="lazy" style="width:100%;height:auto">
</a>

The map compares projects listed as completed by the Department of Public Works and Highways (DPWH) with Sentinel-2 satellite imagery. It shows where construction is visible from space. The code is open source and can be adapted for other countries.

[Open the map →](https://jpdeleon.github.io/ghostwatch/map/) &middot; [Methodology](https://jpdeleon.github.io/ghostwatch/methodology/) &middot; [Code](https://github.com/jpdeleon/ghostwatch)

---

### fastquant: algorithmic trading

[fastquant](https://github.com/enzoampil/fastquant) lets you backtest and optimize trading strategies in a few lines of Python. I am a core contributor, with 90 commits and more than 20 merged pull requests, including:

* Data retrieval and caching for Philippine Stock Exchange (PSE) and crypto data, with configurable time resolution
* Backtest returns, transaction history, and portfolio features
* A network module for analyzing stock sectors and subsectors
* Analysis notebooks published on the project blog

[Code](https://github.com/enzoampil/fastquant) &middot; [My contributions](https://github.com/enzoampil/fastquant/pulls?q=is%3Apr+author%3Ajpdeleon+is%3Amerged)
