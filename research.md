---
layout: default
title: Research
nav: research
permalink: /research.html
---
# Research

<nav class="research-index" aria-label="Research projects">
  <a href="#neuroai">NeuroAI</a> · <a href="#organoids">Cellular phenotypes</a> · <a href="#mecp2">MECP2</a> · <a href="#cancer">Computational oncology</a>
</nav>

## Language model representations and dynamic functional connectivity {#neuroai}

<div class="research-byline">LIT Lab · Georgia Tech · May 2026–present</div>

Can representations from language models predict how brain-network connectivity changes as people listen to stories?

I develop encoding models that predict time-varying functional connectivity in naturalistic fMRI data. My approach combines contextual GPT-2 representations, sliding-window connectivity estimates, and ridge regression across 366 brain-region pairs.

In an initial benchmark of 84 stories, I used story-grouped nested cross-validation, circular-shift null distributions, and multiple-comparison correction to evaluate predictive performance and statistical significance. I am now investigating the reliability of dynamic connectivity estimates and comparing methods for aggregating language model features over time.

**Methods:** GPT-2, fMRI, ridge regression, nested cross-validation, Python, SLURM  
**Mentors:** Dr. Anya Ivanova and Dr. Jin Li

---

## Characterizing cellular phenotypes in brain organoids {#organoids}

<div class="research-byline">Shi Lab · Emory University · Aug 2025–present</div>

I develop computational methods to characterize cellular phenotypes associated with neurodevelopmental disorders using microscopy and spatial transcriptomic data.

My work includes spatial gene expression analysis across more than 25,000 cells and CNN-based classification of 2,992 two-channel microscopy crops. I evaluate classifier generalization using well-level holdout validation and use principal component analysis to examine learned features.

I also develop workflows for image preprocessing, deconvolution, and quality control.

**Methods:** CNNs, PCA, Scanpy, AnnData, Seurat, Python, MATLAB, Fiji  
**Mentor:** Dr. Hailing Shi

---

## Computational analysis of MECP2 missense variants {#mecp2}

<div class="research-byline">Shi Lab · Emory University · 2025–present</div>

I use AlphaMissense variant-effect predictions and protein modeling to investigate disease-associated missense variants in *MECP2*. I also design primers and mutant constructs for molecular cloning.

**Methods:** AlphaMissense, protein modeling, primer design, molecular cloning

---

## Deep learning for spatial transcriptomics and pancreatic cancer {#cancer}

<div class="research-byline">Zhang Lab · Georgia Tech · Jun 2024–Feb 2025</div>

I developed lncTransformer, a transformer model for analyzing pancreatic cancer transcriptomic data that identified more than 10 candidate prognostic long non-coding RNA (lncRNA) biomarkers.

I also developed a graph variational autoencoder to reconstruct three-dimensional tumor organization from spatial transcriptomic data across adjacent tissue sections.

**Methods:** Transformers, graph variational autoencoders, spatial transcriptomics  
**Recognition:** First place in Computational Biology, Georgia State Science Fair
