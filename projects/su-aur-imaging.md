---
layout: portfolio
title: SU Aur imaging pipeline
subtitle: Turning raw polarimetric images into a first look at a planet-forming disk.
eyebrow: Image processing / Python / Astronomy
meta-description: Jerome de Leon's image-processing pipeline for Subaru/HiCIAO polarimetric imaging of the young star SU Aur.
permalink: /projects/su-aur-imaging/
---
[← Software & data]({{ '/software/' | relative_url }})

## Problem

Faint light scattered by dust around a young star is buried in the glare of the star itself. Polarimetric imaging separates the polarized disk signal from the mostly unpolarized starlight, but only if the raw detector images are carefully cleaned, corrected, and aligned first.

## My role

During a two-month internship at the Academia Sinica Institute of Astronomy and Astrophysics (ASIAA) in 2014, I wrote the reduction pipeline and analyzed near-infrared images of SU Aur taken with the HiCIAO camera on the 8-m Subaru Telescope. The observations came from the SEEDS survey team, and the scientific interpretation was a collaboration with my supervisor and co-authors.

## Approach

I wrote the pipeline as a sequence of Python programs, using IRAF tasks for the geometric steps:

1. Split each raw frame into its four polarization channels.
2. Subtract the background and detector dark current.
3. Divide by flat fields to remove pixel-to-pixel sensitivity variations.
4. Correct optical distortion with IRAF's geometric transformation tools.
5. Align the point-spread functions of paired channels so they can be subtracted cleanly.
6. Compute the Stokes I, Q, and U parameters, use them to compute more accurate intrinsic values, and derive polarized intensity and angle.
7. Rotate and combine frames to account for field rotation during the observation.

Each step writes its output to its own folder, so intermediate images can be inspected and any step rerun on its own.

<figure>
  <img src="{{ '/img/research/su_aur.png' | relative_url }}" alt="Polarized intensity image of SU Aur with a polarization vector map, showing extended tail-like structures around the disk" loading="lazy" width="850" height="435">
  <figcaption>Polarized intensity of SU Aur with polarization vectors, from de Leon et al. (2015). The region nearest the star is masked to show the disk structure.</figcaption>
</figure>

## Result and evidence

The reduced images revealed extended tail-like structures around SU Aur at high resolution for the first time. The work was published as a first-author letter, and the structures motivated a follow-up study at radio wavelengths (Akiyama et al. 2018).

<div class="portfolio-actions">
  <a class="portfolio-button" href="https://ui.adsabs.harvard.edu/abs/2015ApJ...806L..10D/abstract">Read de Leon et al. (2015)</a>
  <a class="portfolio-button secondary" href="https://github.com/jpdeleon/aurigae/blob/main/report.pdf">Pipeline report (PDF)</a>
</div>

[Research context]({{ '/research/' | relative_url }}) · [Experience]({{ '/cv/' | relative_url }})
