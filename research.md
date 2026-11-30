---
layout: research
title: Research
hero_image: img/hero_backgrounds/Research-page.jpg
fallback_color: 536eb1
---

## Renewable energy resource planning

![Renewable Energy Planning Figure](img/research/inter-provincial-transmission-figure.jpg)
Reaching high penetrations (>50%) of intermittent renewable energy requires careful assessment of resource quality, land use, supporting infrastructure, and power system reliability. Our work combines high-resolution weather data and geospatial layers to rank infrastructure siting decisions, and develops novel algorithmic combinations with capacity expansion planning optimizations.

{% assign renewable_posts = site.posts
  | where_exp: "post", "post.tags contains 'renewable_energy_planning'"
  | sort: "date"
  | reverse
  | slice: 0, 3
%}

{% include research-post-list.html
    posts=renewable_posts
    projects_link="/projects.html#renewable_energy_planning"
    papers_link="/publications.html#renewable_energy_planning"
    models_link="/models_and_data.html#renewable-energy-planning"
%}

## Global trade and investment in clean energy supply chains

![Clean Energy Trade Figure](img/research/critical-mineral-demand-figure.jpg)
Clean energy technologies are produced through global supply chains, and much of their manufacturing is concentrated in a few countries, China in particular. Governments are responding with tariffs, local-content rules, investment screening, and other trade barriers, which aim to build domestic industry and reduce supply risks but can raise costs and slow deployment. Our work uses trade data, supply chain models, and energy system models to measure how trade and investment policies affect the cost and pace of the clean energy transition, with a focus on the United States, China, India, and Southeast Asia.

{% assign clean_energy_posts = site.posts
  | where_exp: "post", "post.tags contains 'clean_energy_trade'"
  | sort: "date"
  | reverse
  | slice: 0, 3
%}

{% include research-post-list.html
    posts=clean_energy_posts
    projects_link="/projects.html#clean_energy_trade"
    papers_link="/publications.html#clean_energy_trade"
    models_link="/models_and_data.html#clean-energy-trade"
%}

## Affordable and reliable low-carbon power market models

![Power Markets Figure](img/research/china-power-market-figure.jpg)
Grid integration of renewable energy depends on the structure of operations and markets, which vary in terms of effectiveness in managing variability and uncertainty. Our work examines real-world dispatch and scheduling institutions in both advanced and emerging power markets in order to develop affordable and reliable solutions to low-carbon energy development.

{% assign power_markets_posts = site.posts
  | where_exp: "post", "post.tags contains 'power_markets'"
  | sort: "date"
  | reverse
  | slice: 0, 3
%}

{% include research-post-list.html
    posts=power_markets_posts
    projects_link="/projects.html#power_markets"
    papers_link="/publications.html#power_markets"
    models_link="/models_and_data.html#power-markets"
%}

## Political economy of industrial policy and low-carbon transitions in firms

![Political Economy Figure](img/research/sustainability-transition-figure.jpg)
Climate goals are increasingly being furthered by a range of policy tools, including industrial policy designed to stimulate localization of manufacturing. These policies must balance key trade-offs in maintaining political support while taking advantage of globalization-induced economies of scale. At the center of these efforts is the role of the firm and its decisions to embrace (or not) a low-carbon transition. With state-owned enterprises dominant in many countries’ energy sectors, typical models of firm behavior may be insufficient.

{% assign political_economy_posts = site.posts
  | where_exp: "post", "post.tags contains 'political_economy'"
  | sort: "date"
  | reverse
  | slice: 0, 3
%}

{% include research-post-list.html
    posts=political_economy_posts
    projects_link="/projects.html#political_economy"
    papers_link="/publications.html#political_economy"
%}