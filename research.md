---
layout: default
title: Research
nav: research
permalink: /research.html
---
# Research

A few projects I've worked on across machine learning, neuroscience, and computational biology.

<nav class="research-index" aria-label="Research projects">
  <a href="#neuroai">NeuroAI</a> · <a href="#organoids">Cellular phenotypes</a> · <a href="#mecp2">MECP2</a> · <a href="#cancer">Computational oncology</a>
</nav>

## Language models & dynamic brain connectivity {#neuroai}

<div class="research-byline">LIT Lab · Georgia Tech · May 2026–present</div>

I'm working on the question of whether representations from language models can predict changes in how different brain networks interact during story comprehension.

I use GPT-2 representations, sliding-window functional connectivity, and ridge regression to model time-varying interactions across 366 brain-region pairs in naturalistic fMRI data. The initial benchmark included 84 stories, with story-grouped cross-validation, circular-shift null testing, and multiple-comparison correction.

My current work also explores the reliability of dynamic connectivity and how different ways of aggregating language representations affect encoding performance.

**Methods:** GPT-2, fMRI, ridge regression, Python, SLURM  
**Mentorship:** Dr. Anya Ivanova and Dr. Jin Li  
**Status:** Ongoing research

---

## Learning cellular phenotypes in brain organoids {#organoids}

<div class="research-byline">Shi Lab · Emory University · Aug 2025–present</div>

I'm developing computational workflows to understand how disease-associated variants affect brain organoid cells. I work with spatial gene expression data and microscopy, using classification and unsupervised analysis to explore differences between experimental conditions.

My work includes analyzing 25,000+ cells, training CNN classifiers on 2,992 two-channel microscopy crops, and evaluating generalization by holding out wells. I also build tools for image preprocessing, deconvolution, and quality control.

**Methods:** CNNs, PCA, Scanpy, AnnData, Seurat, Python, MATLAB, Fiji  
**Mentorship:** Dr. Hailing Shi  
**Status:** Ongoing research

---

## Investigating MECP2 missense variants {#mecp2}

<div class="research-byline">Shi Lab · Emory University · 2025–present</div>

I'm interested in connecting computational predictions of variant effects with experimental molecular biology. This project uses AlphaMissense and protein modeling to investigate potential structural and functional effects of disease-associated MECP2 missense variants, along with mutant construct design and molecular cloning.

**Methods:** AlphaMissense, protein modeling, primer design, molecular cloning  
**Status:** Ongoing research; computational predictions require experimental validation

---

## Deep learning for pancreatic cancer {#cancer}

<div class="research-byline">Zhang Lab · Georgia Tech · Jun 2024–Feb 2025</div>

I developed lncTransformer, a transformer-based model to discover candidate prognostic long non-coding RNA biomarkers in pancreatic cancer, identifying more than 10 candidates for further investigation.

I also developed a graph variational autoencoder to reconstruct three-dimensional tumor organization using spatial transcriptomic data.

**Methods:** Transformers, graph variational autoencoders, spatial transcriptomics  
**Recognition:** First place in Computational Biology at the Georgia State Science Fair  
**Status:** Past research; candidate biomarkers require further validation

---

<small>These are descriptions of my past and ongoing research projects, not a list of peer-reviewed publications.</small>
