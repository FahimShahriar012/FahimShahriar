---
layout: page
permalink: /repositories/
title: repositories
description: Open-source code, reproducible simulations, and engineering projects by Fahim Shahriar.
nav: true
nav_order: 4
---

Explore code and project updates from Fahim Shahriar’s GitHub profile. The repository cards below are loaded from GitHub so descriptions and activity stay current.

{% if site.data.repositories.github_users %}

## GitHub users

<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for user in site.data.repositories.github_users %}
    {% include repository/repo_user.liquid username=user %}
  {% endfor %}
</div>

## Live GitHub Activity

<div align="center">
  <a href="https://github.com/FahimShahriar012">
    <img width="98%" src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=FahimShahriar012&amp;theme=github_dark" alt="Live GitHub contribution summary for Fahim Shahriar" loading="lazy" />
  </a>
  <br />
  <img width="48%" src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=FahimShahriar012&amp;theme=github_dark" alt="Live top languages by repository" loading="lazy" />
  <img width="48%" src="https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=FahimShahriar012&amp;theme=github_dark" alt="Live top languages by commit" loading="lazy" />
</div>

---

{% if site.repo_trophies.enabled %}
{% for user in site.data.repositories.github_users %}
{% if site.data.repositories.github_users.size > 1 %}

  <h4>{{ user }}</h4>
  {% endif %}
  <div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% include repository/repo_trophies.liquid username=user %}
  </div>

---

{% endfor %}
{% endif %}
{% endif %}

{% if site.data.repositories.github_repos %}

## GitHub Repositories

<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for repo in site.data.repositories.github_repos %}
    {% include repository/repo.liquid repository=repo %}
  {% endfor %}
</div>
{% endif %}
