---
layout: page
title: projects
permalink: /projects/
description: Research and engineering projects in robotics, wireless communications, and sustainable energy.
nav: true
nav_order: 3
---

<style>
.research-portfolio { --rp-line: color-mix(in srgb, var(--global-theme-color) 24%, transparent); }
.research-portfolio__intro { padding: 1.4rem 1.5rem; margin: 0 0 1.5rem; border: 1px solid var(--rp-line); border-radius: 1rem; background: color-mix(in srgb, var(--global-theme-color) 6%, transparent); }
.research-portfolio__eyebrow { margin: 0 0 .4rem; color: var(--global-theme-color); font-size: .78rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
.research-portfolio__intro h2 { margin: 0 0 .55rem; }
.research-portfolio__intro p:last-child { max-width: 52rem; margin: 0; }
.research-project-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.research-project { display: flex; flex-direction: column; min-height: 16rem; padding: 1.25rem; border: 1px solid var(--rp-line); border-radius: .9rem; background: var(--global-bg-color); box-shadow: 0 8px 24px rgba(20, 32, 50, .06); }
.research-project__index { color: var(--global-theme-color); font-size: .78rem; font-weight: 700; letter-spacing: .08em; }
.research-project h3 { margin: .45rem 0 .55rem; font-size: 1.15rem; }
.research-project p { margin: 0 0 .85rem; }
.research-project__tags { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: auto; padding-top: .4rem; }
.research-project__tag { padding: .24rem .55rem; border: 1px solid var(--rp-line); border-radius: 999px; font-size: .78rem; }
.research-project__link { margin-top: .8rem; font-size: .9rem; font-weight: 600; }
@media (max-width: 680px) { .research-project-grid { grid-template-columns: 1fr; } .research-project { min-height: auto; } }
</style>

<section class="research-portfolio" aria-label="Research projects">
  <div class="research-portfolio__intro">
    <p class="research-portfolio__eyebrow">Selected work · Research and engineering</p>
    <h2>Projects at the intersection of autonomy and intelligent systems</h2>
    <p>These project areas connect simulation, control, sensing, and data analysis. Each card summarizes the question, methods, and tools behind the work.</p>
  </div>

  <div class="research-project-grid">
    <article class="research-project">
      <span class="research-project__index">01 · ROBOTICS</span>
      <h3>Franka Emika Panda Manipulation &amp; Control</h3>
      <p>Developing Python and C++ control strategies for single-arm and dual-arm Panda robots, with attention to Cartesian motion, inverse kinematics, and contact-rich interaction.</p>
      <div class="research-project__tags"><span class="research-project__tag">MuJoCo</span><span class="research-project__tag">ROS 2</span><span class="research-project__tag">Webots</span><span class="research-project__tag">OpenCV</span></div>
      <a class="research-project__link" href="{{ '/publications/' | relative_url }}">Related work in publications →</a>
    </article>

    <article class="research-project">
      <span class="research-project__index">02 · WIRELESS SYSTEMS</span>
      <h3>5G/6G MIMO Antennas &amp; Metamaterial Absorbers</h3>
      <p>Exploring compact MIMO and microstrip antenna configurations for millimeter-wave and Ku-band applications, alongside metamaterial structures for resonance control and absorption.</p>
      <div class="research-project__tags"><span class="research-project__tag">CST Studio Suite</span><span class="research-project__tag">mmWave</span><span class="research-project__tag">Ku-band</span><span class="research-project__tag">Metamaterials</span></div>
      <a class="research-project__link" href="{{ '/publications/' | relative_url }}">Related work in publications →</a>
    </article>

    <article class="research-project">
      <span class="research-project__index">03 · SUSTAINABLE ENERGY</span>
      <h3>Renewable Energy &amp; Smart Grid Simulation</h3>
      <p>Bringing together photovoltaic-system simulation, smart-grid studies, and unsupervised analysis of wind-turbine operating data to investigate reliable and sustainable energy systems.</p>
      <div class="research-project__tags"><span class="research-project__tag">Photovoltaics</span><span class="research-project__tag">Smart grids</span><span class="research-project__tag">Anomaly detection</span></div>
    </article>

    <article class="research-project">
      <span class="research-project__index">04 · LONG-TERM DIRECTION</span>
      <h3>Simulation-to-Deployment Autonomy</h3>
      <p>Long-term interests include autonomous driving and industry-level digital transformation, with a focus on carrying validated methods from simulation toward practical deployment.</p>
      <div class="research-project__tags"><span class="research-project__tag">Autonomous systems</span><span class="research-project__tag">Digital transformation</span><span class="research-project__tag">Deployment</span></div>
    </article>

  </div>
</section>
