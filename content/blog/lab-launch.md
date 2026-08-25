---
title: "Lab launch: what NRDL is, and what we're working on first"
date: "2026-08-22"
author: "NRDL"
summary: "An introduction to the Neural Representation Dynamics Lab, our research philosophy, and the APE vs. RoPE program that anchors our current work."
tags: ["announcement", "vit", "positional"]
---

The **Neural Representation Dynamics Lab (NRDL)** is a small research group focused on understanding how neural networks represent, transform, and use structured information internally. We care about mechanistic interpretability, representation geometry, and how internal computations produce observable model behavior.

The lab is intentionally research-driven. Members are encouraged to develop their own questions, run experiments, challenge existing hypotheses, and pursue directions that can grow into independent projects.

## What we're studying first

Our current program is a mechanistic account of positional representations in Vision Transformers. The specific comparison we care about is between Absolute Positional Embeddings (APE) and Rotary Positional Embeddings (RoPE).

We have preliminary evidence that these two schemes produce substantially different internal representations of position:

- Under APE, there are explicit positional features in the residual stream, including row and column selective features. Ablating them causally reduces spatial organization measured by SSDC under RPI.
- Under RoPE, positional structure appears far less explicit in the residual stream. Instead, spatial information shows up inside attention outputs, and ablating attention removes many of the positional features that do exist further downstream.

We are currently investigating whether RoPE regenerates positional structure dynamically through the attention computation, and how that structure is carried across layers.

## Where we're going

From here, the program branches into three more directions:

1. A full mechanistic decomposition of how APE row and column features form.
2. A mechanistic decomposition of RoPE, tracing the causal path from rotary embeddings into attention and back into the residual stream.
3. Connecting these mechanisms to observable behavior: resolution extrapolation, robustness, and spatial generalization.

The broader goal of the lab is to move from **observing** representation differences to **identifying** their mechanisms to **establishing** causality to **explaining** downstream consequences. Positional representations in ViTs are our first case study. The broader program is about the dynamics and structure of neural representations more generally.
