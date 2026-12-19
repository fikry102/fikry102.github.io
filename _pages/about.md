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
  summary: I study how vision models adapt to new categories and styles with limited supervision. I use reinforcement learning to align generated images with prompts and ground video reasoning in visual evidence.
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

phd_topic:
  en: Model Adaptation and Reinforcement Learning–Based Alignment for Visual Understanding and Generation
  zh: 面向视觉理解与生成的模型适配与强化对齐方法研究

research_themes:
  - number: "01"
    label: Adaptation · Few-shot classification
    title: How can a model recognize a new species from a single photo?
    description: The model learns prototypes for shared attributes such as beak shape and wing color. It combines these prototypes with features from the photo to represent the new species.
    project: Compositional Prototypical Networks
    url: https://ojs.aaai.org/index.php/AAAI/article/view/26082
  - number: "02"
    label: Adaptation · Image composition
    title: How can a photographed object fit into a painting and stay recognizable?
    description: Paired photos and paintings of the same object are rare. I use style transfer to create training pairs and a collage to show the model where the object belongs.
    project: StyleCom
    url: https://github.com/fikry102/StyleCom
  - number: "03"
    label: Alignment · Text-to-image generation
    title: How can a final image score guide earlier generation steps?
    description: I sample several outcomes from the same denoising step to estimate its expected reward. I normalize rewards separately so that both spelling and text color can guide training.
    project: Multi-GRPO
    url: https://github.com/fikry102/Multi-GRPO
  - number: "04"
    label: Alignment · Video reasoning
    title: Did the model use the video or just guess the right answer?
    description: I compare responses to the original video and a version with fewer frames or less detail. When both answers are correct, I also reward consistency in the reasoning behind them.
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
