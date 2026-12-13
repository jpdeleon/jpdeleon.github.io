---
layout: portfolio
title: Philippine Congress analysis
subtitle: Making legislative data easier to inspect, analyze, and explain.
eyebrow: Civic data / Reproducible analysis / Public communication
meta-description: Reproducible Philippine Congress analysis connecting public legislative data with inspectable methods and interactive explanations.
permalink: /projects/congress/
---
[← Software & data]({{ '/software/' | relative_url }})

## Problem

Public legislative records need context, quality checks, and clear methods before readers can use them to assess patterns in legislative activity.

## My role

I contribute data-driven explainers with BetterGov, including this Congress analysis. The work builds on the Open Congress API and the wider civic technology community's data infrastructure.

## Approach

Executable analysis chapters retrieve API data and connect questions with code, visualizations, and interpretation. Data-completeness checks establish which comparisons the records support. Interactive charts and searchable tables help readers explore results; visible methods make the analysis auditable.

<figure>
  <img src="{{ '/img/projects/congress-book.png' | relative_url }}" alt="Congress book chapter with a searchable table of congresses from the 8th to the 20th and an interactive bar chart of House and Senate bills filed" loading="lazy" width="760" height="1160">
  <figcaption>Screenshot of the published book's legislative productivity chapter, captured 13 December 2026: a searchable table of congresses and an interactive chamber profile.</figcaption>
</figure>

### Architecture and technical decisions

- **Executable book.** The site is a Jupyter Book (MyST) whose chapters run their analysis code at build time, so every chart is generated from the data rather than pasted in.
- **API as the single source.** Chapters query the hosted Open Congress API by default; one setting points the book at a different API instance.
- **Audit before comparison.** A metadata and text-quality chapter records gaps, such as missing Senate bills for earlier congresses, so later charts do not mistake missing data for inactivity.
- **Full-text ingestion.** A separate script downloads bill PDFs, extracts their text, and writes analysis-ready tables (CSV, JSON Lines, and Parquet) with download manifests.
- **Automated publishing.** A GitHub Actions workflow builds the static site and publishes it to GitHub Pages.

<figure>
  <img src="{{ '/img/projects/congress-workflow.svg' | relative_url }}" alt="Retrieve legislative data from the API, check completeness and analyze it, then publish methods and interactive explanations" loading="lazy" width="720" height="470">
  <figcaption>Analysis workflow summarized from the public project documentation.</figcaption>
</figure>

## Result and engineering evidence

The public book has nine chapters covering the data API, congress activity, the bill pipeline, policy topics, legislator productivity, membership history, data quality, legislator networks, and legislative events. Rendered charts depend on API availability during execution, so readers can also inspect the source and methodology.

<div class="portfolio-actions">
  <a class="portfolio-button" href="https://jpdeleon.github.io/congress/">Read the analysis</a>
  <a class="portfolio-button secondary" href="https://github.com/jpdeleon/congress">Source code</a>
</div>
