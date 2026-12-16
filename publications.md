---
layout: page
css: "/css/publications.css"
title: Publications
subtitle: Selected studies of exoplanets and planet-forming environments.
meta-description: Selected first-author and collaborative astronomy papers by Jerome de Leon, with links to the original research.
comments: false
carbonads: false
---

Below are selected first-author works, followed by an automatically updated list from [NASA ADS](https://ui.adsabs.harvard.edu/). See also [Google Scholar](https://scholar.google.com/citations?user=_Z8ialwAAAAJ&hl=en).

---

## First-author papers

<img class="pub-thumb" src="/img/research/planets_tess.webp" alt="Young planets from K2 and TESS, including TOI-179b" width="160" height="149" loading="lazy">

**A sub-Neptune transiting the young field star HD 18599 (TOI-179) at 40 pc**
de Leon et al. (2023) — *Monthly Notices of the Royal Astronomical Society*
<br>Discovery and validation of a young (~300 Myr) sub-Neptune using TESS, Spitzer, and Gaia data.
[ADS](https://ui.adsabs.harvard.edu/abs/2023MNRAS.522..750D/abstract)

---

<img class="pub-thumb" src="/img/research/planets_k2.webp" alt="K2 planets, with the 37 new planets highlighted" width="160" height="150" loading="lazy">

**37 new validated planets in overlapping K2 campaigns**
de Leon et al. (2021) — *Monthly Notices of the Royal Astronomical Society*
<br>Combines overlapping observation campaigns to validate and characterize 37 planets.
[ADS](https://ui.adsabs.harvard.edu/abs/2021MNRAS.508..195D/abstract) &middot; [Google Scholar](https://scholar.google.com/citations?user=_Z8ialwAAAAJ&hl=en)

---

<img class="pub-thumb" src="/img/research/su_aur.webp" alt="Subaru polarized-intensity image of the SU Aur disk" width="160" height="82" loading="lazy">

**Near-IR High-Resolution Imaging Polarimetry of the SU Aur Disk: Clues for Tidal Tails?**
de Leon et al. (2015) — *The Astrophysical Journal Letters*
<br>First high-resolution detection of tail structures in the SU Aur protoplanetary disk using Subaru telescope.
[ADS](https://ui.adsabs.harvard.edu/abs/2015ApJ...806L..10D/abstract)

---

## Selected co-authored papers

- Bouma et al. (2020) — Grazing Saturn-sized planet TOI-837 in a young star cluster
- Barragan et al. (2019) — First mass measurement of young low-density Neptune K2-100
- Mayama et al. (2019) — Misaligned disks around the SR 24 triple star system
- Uyama et al. (2018) — Gap and spiral structures in LkHα 330
- Livingston et al. (2018) — Transiting multi-planet system in the Praesepe open cluster
- Akiyama et al. (2018) — Radio follow-up of the SU Aur disk tail structure

Full list: [Google Scholar](https://scholar.google.com/citations?user=_Z8ialwAAAAJ&hl=en)

{% comment %}The Iapetus abstract credits Julia de Leon.{% endcomment %}
{% assign pubs = site.data.pubs | where_exp: "paper", "paper.url != 'https://ui.adsabs.harvard.edu/abs/2022eas..conf.2049T'" %}
{% if pubs %}
{% assign total_citations = 0 %}{% assign first_count = 0 %}
{% for p in pubs %}{% assign total_citations = total_citations | plus: p.citations %}{% assign lead = p.authors.first | downcase %}{% if lead contains "de leon" %}{% assign first_count = first_count | plus: 1 %}{% endif %}{% endfor %}
---

## All publications

<p class="pub-stats"><strong>{{ pubs.size }}</strong> publications &middot; <strong>{{ first_count }}</strong> first-author &middot; <strong>{{ total_citations }}</strong> citations <span class="pub-updated">(NASA ADS, via my <a href="https://github.com/jpdeleon/cv">CV</a>)</span></p>

<ol class="pub-list">
{% for p in pubs %}
  {% assign lead = p.authors.first | downcase %}
  <li{% if lead contains "de leon" %} class="pub-first"{% endif %}>
    <span class="pub-title">{{ p.title | escape }}</span>
    <span class="pub-meta">{{ p.authors.first | split: "," | first | escape }}{% if p.authors.size == 2 %} &amp; {{ p.authors.last | split: "," | first | escape }}{% elsif p.authors.size > 2 %} et al.{% endif %} ({{ p.year | escape }}), <em>{{ p.pub | escape }}</em>{% if p.citations > 0 %} &middot; {{ p.citations }} citation{% if p.citations != 1 %}s{% endif %}{% endif %}</span>
    <span class="pub-links"><a href="{{ p.url | escape }}">ADS</a>{% if p.arxiv %} &middot; <a href="https://arxiv.org/abs/{{ p.arxiv | escape }}">arXiv</a>{% endif %}{% if p.doi %} &middot; <a href="https://doi.org/{{ p.doi | escape }}">DOI</a>{% endif %}</span>
  </li>
{% endfor %}
</ol>
{% endif %}
