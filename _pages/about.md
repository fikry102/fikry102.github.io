---
layout: about
title: about
permalink: /

profile:
  align: right
  image: fikry.jpg
  image_alt: Golden checkmark artwork representing the motto Do what's right
  image_circular: false
  more_info: >
    <p class="profile-motto">Do what’s right.</p>

hero:
  eyebrow: PhD Candidate · University of Chinese Academy of Sciences (UCAS)
  summary: I study model adaptation and reinforcement learning for visual understanding and generation. My recent work focuses on fine-grained credit assignment in multi-objective text-to-image generation and consistency-based reward design for video reasoning.
  tags:
    - Few-Shot Learning
    - Image Generation
    - Video Reasoning
    - Reinforcement Learning
  links:
    - label: Google Scholar
      url: https://scholar.google.com/citations?user=5RsTfwYAAAAJ
      icon: ai ai-google-scholar
      external: true
    - label: GitHub
      url: https://github.com/fikry102
      icon: fa-brands fa-github
      external: true
    - label: CV
      url: /cv/
      icon: fa-regular fa-file-lines
    - label: Email
      url: mailto:luqiang20@mails.ucas.ac.cn
      icon: fa-regular fa-envelope

phd_topic: Model Adaptation and Reinforcement Learning–Based Alignment for Visual Understanding and Generation

research_themes:
  - number: "01"
    label: Model adaptation · Representation transfer
    title: Compositional prototypes for few-shot classification
    description: CPN learns attribute prototypes from base classes and combines them according to the attribute scores of each novel class. A learned weight generator fuses the resulting compositional prototype with the visual prototype from the support set.
    project: Compositional Prototypical Networks
    url: https://ojs.aaai.org/index.php/AAAI/article/view/26082
  - number: "02"
    label: Model adaptation · Supervised fine-tuning
    title: Cross-domain image composition with paired supervision
    description: StyleCom uses content-preserving style transfer to construct instance-aligned training triplets. It fine-tunes FLUX.1-Dev with a collage prior that encodes foreground appearance and spatial layout.
    project: StyleCom
    url: https://github.com/fikry102/StyleCom
  - number: "03"
    label: Reinforcement learning · Credit assignment
    title: Multi-group advantage estimation for text-to-image alignment
    description: Multi-GRPO uses tree-structured rollouts to estimate returns for individual denoising segments. It normalizes returns across trajectories separately for each reward, then takes a weighted sum of the resulting advantages.
    project: Multi-GRPO
    url: https://github.com/fikry102/Multi-GRPO
  - number: "04"
    label: Reinforcement learning · Reward design
    title: Consistency rewards for video reasoning
    description: Video-Aligner extends GRPO with two consistency rewards. One compares answer accuracy across original and spatiotemporally degraded videos. The other measures the semantic similarity of reasoning traces in pairs of correct responses.
    project: Video-Aligner

writing:
  - index: "01"
    title: "A Complete Mathematical Derivation of DDPM: Denoising Diffusion Probabilistic Models"
    platform: Medium
    url: https://ai2060.medium.com/denoising-diffusion-probabilistic-models-9ff0bfc98167?sk=4f5e077e8bc75f347012c4b205020e52
  - index: "02"
    title: "Flow-GRPO: Training Flow Matching Models via Online RL"
    platform: Medium
    url: https://medium.com/@ai2060/flow-grpo-training-flow-matching-models-via-online-rl-e016cbee7258?sk=1812101004117261bd4adfaec4ecba5f
  - index: "03"
    title: "Diffusion Models: From SDEs and ODEs to One-Step Generation"
    platform: Zhihu
    url: https://zhuanlan.zhihu.com/p/2086615062626709520
  - index: "04"
    title: "Beyond GRPO: Stabilization, DAPO, GSPO, SAPO, and Mid-Training"
    platform: Zhihu
    url: https://zhuanlan.zhihu.com/p/2095937971048428358

academic_service:
  role: Reviewer
  venue: IEEE Transactions on Image Processing (TIP)
  date: 2026-11-03
  url: https://www.webofscience.com/wos/author/record/RLJ-7657-2026

news: false
selected_papers: true
social: false
---

## Research in practice

I am a direct-entry PhD candidate in Computer Science at the University of Chinese Academy of Sciences. I expect to graduate in June 2028.

At Alibaba Cloud, I worked on cross-domain image composition and few-step video generation. At Youku, I developed reinforcement learning methods for text-to-image generation and video reasoning. I also explored speech-driven lip synchronization at RightBrainAI and generated driving videos from road layouts at Megvii.
