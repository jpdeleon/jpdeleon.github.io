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
  <img src="{{ '/img/projects/congress-workflow.svg' | relative_url }}" alt="Retrieve legislative data from the API, check completeness and analyze it, then publish methods and interactive explanations" loading="lazy" width="720" height="470">
  <figcaption>Analysis workflow summarized from the public project documentation.</figcaption>
</figure>

## Result and engineering evidence

The public book connects legislative data with reproducible methods and explanatory narratives. Its repository includes ingestion scripts and a deployment workflow. Rendered charts depend on API availability during execution, so readers can also inspect the source and methodology.

<div class="portfolio-actions">
  <a class="portfolio-button" href="https://jpdeleon.github.io/congress/">Read the analysis</a>
  <a class="portfolio-button secondary" href="https://github.com/jpdeleon/congress">Source code</a>
</div>
