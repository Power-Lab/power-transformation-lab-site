---
layout: research
title: Research
hero_image: img/hero_backgrounds/Research-page.jpg
fallback_color: 536eb1
---


<section class="research-theme" id="renewable_energy_planning" markdown="1">

## Renewable energy resource planning

Reaching high penetrations (>50%) of intermittent renewable energy requires careful assessment of resource quality, land use, supporting infrastructure, and power system reliability. Our work combines high-resolution weather data and geospatial layers to rank infrastructure siting decisions, and develops novel algorithmic combinations with capacity expansion planning optimizations.

<figure class="research-theme__figure" markdown="1">
[![Reaching carbon neutrality in China: Temporal and subnational limitations of renewable energy scale-up](/img/research/inter-provincial-transmission-figure.jpg)]({% post_url 2025-10-17-carbon-neutrality-pathways-china %})
<figcaption>Fig. 5, Zhang et al. (2025), Advances in Applied Energy (CC BY)</figcaption>
</figure>

{% assign renewable_posts = site.posts
  | where_exp: "post", "post.tags contains 'renewable_energy_planning' and post.tags contains 'featured'"
  | sort: "date"
  | reverse
  | slice: 0, 3
%}

{% include research-post-list.html
    posts=renewable_posts
    projects_link="/projects.html#renewable_energy_planning"
    papers_link="/publications.html#renewable_energy_planning"
    models_link="/models_and_data.html#renewable-energy-planning"
    project_theme="renewable energy"
%}

</section>

<section class="research-theme" id="clean_energy_trade" markdown="1">

## Global trade and industrial policy in clean energy supply chains

Clean energy manufacturing is concentrated in a few countries, China in particular. Governments are responding with industrial policies, trade barriers, and investment screening, which aim to build domestic industry, reduce supply risks and ensure durability of policies, but can raise costs and slow deployment. Our work combines trade and investment data, supply chain and cost models, and policy analysis to measure how these policies affect both the political economy and the cost and pace of the clean energy transition.

<figure class="research-theme__figure" markdown="1">
[![Critical Mineral Bottlenecks Constrain Sub-Technology Choices in Low-Carbon Energy Deployment](img/research/critical-mineral-demand-figure.jpg)](https://pwrlab.org/2025/09/19/critical-mineral-bottlenecks-sub-technology.html)
<figcaption>Fig. 5, Zhang et al. (2025), Advances in Applied Energy (CC BY)</figcaption>
</figure>

{% assign clean_energy_posts = site.posts
  | where_exp: "post", "post.tags contains 'clean_energy_trade' and post.tags contains 'featured'"
  | sort: "date"
  | reverse
  | slice: 0, 3
%}

{% include research-post-list.html
    posts=clean_energy_posts
    projects_link="/projects.html#clean_energy_trade"
    papers_link="/publications.html#clean_energy_trade"
    models_link="/models_and_data.html#clean-energy-trade"
    project_theme="supply chain"
%}
</section>

<section class="research-theme" id="power_markets" markdown="1">

## Affordable and reliable low-carbon power market models

Grid integration of renewable energy depends on the structure of operations and markets, which vary in terms of effectiveness in managing variability and uncertainty. Our work examines real-world dispatch and scheduling institutions in both advanced and emerging power markets in order to develop affordable and reliable solutions to low-carbon energy development.

<figure class="research-theme__figure" markdown="1">

[![China’s power market reform for a high-renewable future: Key drivers, market design, and prospects](img/research/china-power-market-figure.jpg)](https://pwrlab.org/2026/09/23/china-power-market-reform-high-renewable-future.html)
<figcaption>Fig. 5, Zhang et al. (2025), Advances in Applied Energy (CC BY)</figcaption>
</figure>

{% assign power_markets_posts = site.posts
  | where_exp: "post", "post.tags contains 'power_markets' and post.tags contains 'featured'"
  | sort: "date"
  | reverse
  | slice: 0, 3
%}

{% include research-post-list.html
    posts=power_markets_posts
    projects_link="/projects.html#power_markets"
    papers_link="/publications.html#power_markets"
    models_link="/models_and_data.html#power-markets"
    project_theme="power market"
%}

</section>

<section class="research-theme" id="political_economy" markdown="1">

## Political economy of the low-carbon transition

Sustainable transitions are shaped by political economy features, such as institutions and interest groups, and increasingly geopolitical realities. Our research develops empirical, qualitative and model-based studies to explore the impact of these features on energy system outcomes. Policy-focused engagement seeks to understand the role of state-owned enterprises in the transition and facets of the complex U.S.-China relationship.

<figure class="research-theme__figure" markdown="1">

[![Simulating institutional heterogeneity in sustainability science](img/research/sustainability-transition-figure.jpg)](https://pwrlab.org/2024/02/15/simulating-institutions-sustainability-modeling.html)
<figcaption>Fig. 5, Zhang et al. (2025), Advances in Applied Energy (CC BY)</figcaption>
</figure>

{% assign political_economy_posts = site.posts
  | where_exp: "post", "post.tags contains 'political_economy' and post.tags contains 'featured'"
  | sort: "date"
  | reverse
  | slice: 0, 3
%}

{% include research-post-list.html
    posts=political_economy_posts
    projects_link="/projects.html#political_economy"
    papers_link="/publications.html#political_economy"
    project_theme="political economy"
%}

</section>