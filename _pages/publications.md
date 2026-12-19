---
layout: page
permalink: /publications/
title: publications
description: Selected publications and manuscripts by Qiang Lyu.
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

<h2 class="bibliography">Manuscripts</h2>
{% bibliography --group_by none --query @unpublished %}

{% bibliography --query !@unpublished %}

</div>
