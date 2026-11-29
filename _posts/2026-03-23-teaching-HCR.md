---
layout: post
title: "EN.601.497/697 Human-Centered Robotics: Models and Algorithms"
date: 2026-03-23 11:11:11
term: "Fall 2026"
categories: teaching
description: "In this course, we will study fundamental concepts in human-centered robotics, with an emphasis on mathematical models of human-robot interaction and decision-making algorithms for safely deploying robots in human-populated environments."
author: "AllianceAI"
published: true
show_sidebar: false
permalink: /teaching/HCR/
image: /img/teaching/HCR/hero.png
datatable: false
hero_image: /img/teaching/HCR/hero-wide.png
remove_hero_title: true
menubar_toc: true
link-new-tab: true
mathjax: true
hide_share_buttons: true
hero_height: is-small-tall
no_network: true
hero_scrim: true
---

**Fall 2026 · 3 credits**

**Instructor:** [Prof. Haimin Hu](https://www.cs.jhu.edu/faculty/haimin-hu/)

**Time and Location:** MW 3-4:15 PM, Hodson 305

**Office Hours:** M 4:15-5 PM, Malone 327

**Level:** Graduate & Undergraduate

**Prerequisites:** Linear algebra, calculus, probability, and basic programming (e.g., EN.601.220, 601.226).

**Signup Forms:** <a href="https://docs.google.com/spreadsheets/d/1sutnD1Dj4Z-mbWJmPLFTtC-6GucHD_GP/edit?usp=sharing&ouid=106257093638235710746&rtpof=true&sd=true" target="_blank">Debates</a> · <a href="https://docs.google.com/spreadsheets/d/1wmoeDLFleFKPnt1-nXIKyTjMNMX_wwD3/edit?usp=sharing&ouid=106257093638235710746&rtpof=true&sd=true" target="_blank">Paper Discussions</a>

<div class="notification is-warning is-light" style="padding:.75rem 1rem; margin:.75rem 0;">
If you're presenting a paper at the next lecture, please check in with Prof. Hu at the end of the preceding lecture (your presentation doesn't need to be complete at that point).
</div>

**Report Template:** <a href="https://roboticsconference.org/2019/12/04/paper-format/" target="_blank">RSS Format</a> (LaTeX preferred)

**Assignment Submission:** <a href="https://www.gradescope.com/courses/1362062" target="_blank">Gradescope</a>

**2-Min Lightning Talks Schedule:** <a href="https://docs.google.com/spreadsheets/d/1ZHKNxOin425uS8t-w5yS3Xkq7lK3x4Zz/edit?usp=sharing&ouid=106257093638235710746&rtpof=true&sd=true" target="_blank">Google Sheet</a> · <a href="https://www.youtube.com/watch?v=2ZRGxWknENg" target="_blank">Example Talk</a>

**Final Oral Presentation (In-Person):** <a href="https://docs.google.com/spreadsheets/d/1Mgb6YAFR_z7PcIZg9wL90IR_9rXx6B2f/edit?usp=sharing&ouid=106257093638235710746&rtpof=true&sd=true" target="_blank">Schedule</a> · <a href="https://wse.zoom.us/my/haiminhu" target="_blank">Zoom Link</a>


## Course Description

In this course, we will study fundamental concepts in human-centered robotics, with an emphasis on mathematical models of human-robot interaction and decision-making algorithms for safely deploying robots in human-populated environments. We will ground these ideas in applications such as autonomous vehicles, aerial robots, and home robots.

We will start by introducing the main technical tools for robot planning and control in interactive, safety-critical settings through a game-theoretic lens. After that, we will turn our attention to human-centered robot learning and try to answer two tightly coupled questions: how can robots learn to safely work with humans and help humans learn. The course will combine seminar-style discussions of research papers and whiteboard-style lectures to introduce the key theoretical concepts, and the class project will give you an opportunity to explore the approaches covered in class and possibly combine them with your own research.

After this class, you will be familiar with the state of the art and open challenges in safe and performant human-robot interaction, and you will understand the guarantees and tradeoffs offered by different algorithmic frameworks for human-centered robotics.



## Grading

| Component | Percentage |
|:---|:---:|
| Homework assignments (2 × 15%, mix of theoretical and programming tasks) | 30% |
| Paper discussion | 5% |
| In-class debate | 5% |
| Project lightning talk | 5% |
| Midterm project report | 5% |
| Final project presentation | 20% |
| Final project report | 30% |

*Late policy: Late submissions incur a penalty of 20% points per day.*

<details markdown="1">
<summary><strong>Letter grade conversion</strong> (click to expand)</summary>

<div class="table-container grade-scale-table" markdown="1">

| Score Range | Grade | Score Range | Grade | Score Range | Grade |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 95-100% | A+ | 79-82% | B | 66-70% | C- |
| 90-95% | A | 76-79% | B- | 63-66% | D+ |
| 85-90% | A- | 73-76% | C+ | 60-63% | D |
| 82-85% | B+ | 70-73% | C | Below 60% | F |

*Final scores may be curved.*
</div>

</details>

<details markdown="1">
<summary><strong>Generative AI Policy</strong> (click to expand)</summary>

<p style="border-bottom:none; padding-bottom:0; margin-top:1rem; margin-bottom:.5rem;"><strong>Allowed</strong></p>

- Helping you understand a paper.
- Helping you understand a homework assignment.
- Helping with literature reviews (you are responsible for verifying any **hallucinated references**).
- Brainstorming research ideas.
- Generating **illustrative figures** and **polishing** text in presentations and reports.

<p style="border-bottom:none; padding-bottom:0; margin-bottom:.5rem;"><strong>Not Allowed (can result in losing all points on the assignment)</strong></p>

- Generating **entire slides** in a presentation.
- Generating **entire solutions or paragraphs** in assignments and reports.
- Generating core coding solutions (e.g., all of `main.py`).

</details>


## Reference Textbooks

*(There is no required textbook)*

- Dimitri Bertsekas, *Reinforcement Learning and Optimal Control*.
- Tamer Başar, Geert Jan Olsder, *Dynamic Noncooperative Game Theory*, 2nd Edition.
- David Fridovich-Keil, <a href="https://clearoboticslab.github.io/documents/smooth_game_theory.pdf" target="_blank">*Smooth Game Theory*</a>.
- Somil Bansal, Jaime Fernández Fisac, *Safe Neurosymbolic Learning and Control*.
- Christopher Bishop, *Pattern Recognition and Machine Learning*.
- Andrea Thomaz, Guy Hoffman, Maya Cakmak, <a href="https://hrc2.io/assets/pdfs/papers/ThomazHoffmanCakmak16.pdf" target="_blank">*Computational Human-Robot Interaction*</a>.



## Learning Objectives

- You will learn to **formulate and solve physical human-robot interaction problems** using a set of interdisciplinary tools from game theory, machine learning, dynamical systems, and cognitive science.

- You will explore how different mathematical models can help **inform robot decision-making** in safety-critical, human-interactive settings.

- You will learn **principles and algorithms for ensuring safety** when deploying robots in human-populated environments, including safety filters, dynamic games, planning under uncertainty, and learning-based approaches, and understand different guarantees and tradeoffs associated with various decision-making frameworks.

- You will study **how robots can support and accelerate human learning** through strategic interactions, as well as the algorithmic principles behind it, including shared autonomy, assistance games, and active teaching methods that go beyond reactive assistance.

- Through **debate sessions**, inspired by the [ICRA Robotics Debates](https://www.roboticsdebates.org/), you will develop critical thinking about emerging challenges in modern robotics, and learn to articulate, defend, and critique competing perspectives.

- Through a **5-minute lightning talk**, modeled after common practices at major robotics conferences, you will learn to communicate technical insights concisely and prepare for future conference engagement.

- Through a semester-long project, you will learn the **full pipeline of conducting robotics research**, including dissecting research papers, identifying limitations in existing approaches, formulating problems with suitable models, developing algorithmic solutions, and deploying and verifying them on hardware platforms with real human participants. The [Alliance AI Lab](https://alliance-ai.cs.jhu.edu/) is committed to providing ongoing mentorship and equipment support for students wishing to advance their projects toward publication.



## Syllabus

<div class="table-container">
<table class="table is-fullwidth is-hoverable" style="font-size:0.85rem;">
<thead>
<tr>
  <th style="min-width:3rem">Week</th>
  <th style="min-width:5.5rem">Date</th>
  <th style="min-width:2rem">Lecture</th>
  <th style="min-width:13rem">Topic</th>
  <th style="min-width:9rem">Type</th>
  <th style="min-width:17rem">Notes</th>
</tr>
</thead>
<tbody>

<!-- ── Module I ── -->
<tr class="has-background-info-light">
  <td colspan="6"><strong>Module I: Foundations of Interactive Robotics</strong></td>
</tr>

<tr class="mon-row">
  <td>1</td>
  <td>Aug 31</td>
  <td>1</td>
  <td>Introduction: Why should we study human-centered robotics? <br>
  <a href="https://drive.google.com/file/d/1mEarFeBFHhailApmPH6w_nQEkOXqmZLj/view?usp=sharing" target="_blank">[Slides]</a>
  </td>
  <td><span class="tag is-success is-light">Lecture</span></td>
  <td>
  <strong>Recommended Podcast:</strong> <a href="https://magazine.caltech.edu/post/aaron-ames-wired-robotics-video" target="_blank">Can We Trust Robots?</a>
  <!-- <strong>Recommended Movie:</strong> <a href="https://www.nytimes.com/video/NYT-Presents/100000008464087/the-new-york-times-presents-elon-musks-crash-course.html" target="_blank">Elon Musk's Crash Course</a> -->
  </td>
</tr>

<tr class="wed-row">
  <td>1</td>
  <td>Sep 2</td>
  <td>2</td>
  <td>Elements of Human-Centered Robotics: Dynamical systems, control policies, uncertainty types, safety guarantees, runtime inference <br>
  <a href="https://drive.google.com/file/d/1YZtihyPOQ_h9bh2UFixHpuVpQ30wUCvg/view?usp=sharing">[Slides]</a>
  <a href="https://drive.google.com/file/d/1qH-7rXHfW8CtsvJ57vOW9FSilbC8f3FX/view?usp=sharing" target="_blank">[Slides-annotated]</a>
  </td>
  <td><span class="tag is-success is-light">Lecture</span></td>
  <td><strong>Required Reading:</strong> <a href="http://www-sop.inria.fr/members/Ian.Jermyn/philosophy/writings/Boxonmaths.pdf" target="_blank">All models are wrong. George Box (1976)</a></td>
</tr>

<tr class="mon-row">
  <td>2</td>
  <td>Sep 7</td>
  <td></td>
  <td><em>Labor Day 🏖️</em></td>
  <td></td>
  <td></td>
</tr>

<tr class="wed-row">
  <td>2</td>
  <td>Sep 9</td>
  <td>3</td>
  <td>Robotic motion planning I: Optimal control and dynamic programming <br>
  <a href="https://drive.google.com/file/d/12szbFCISzlSO13Fc8I9D9ufdfWOdewKf/view?usp=sharing">[Slides]</a>
  <a href="https://drive.google.com/file/d/1rDuXEDavja6tE8lITsh7AlhBpsTl7Jj3/view?usp=sharing" target="_blank">[Slides-annotated]</a>
  </td>
  <td><span class="tag is-success is-light">Lecture</span><br>
  <span class="tag is-warning">Signup Forms Due</span></td>
  <td>
    <strong>Optional Reading:</strong> <a href="https://www.annualreviews.org/content/journals/10.1146/annurev-control-053018-023825" target="_blank">A Tour of Reinforcement Learning: The View from Continuous Control. Recht (2019)</a>
  </td>
</tr>

<tr class="mon-row">
  <td>3</td>
  <td>Sep 14</td>
  <td>4</td>
  <td>Robotic motion planning II: ILQR, MPC, RL, Search Algorithms <br>
  <a href="https://drive.google.com/file/d/12szbFCISzlSO13Fc8I9D9ufdfWOdewKf/view?usp=sharing">[Slides]</a>
  <a href="https://drive.google.com/file/d/1rDuXEDavja6tE8lITsh7AlhBpsTl7Jj3/view?usp=sharing" target="_blank">[Slides-annotated]</a>
  </td>
  <td><span class="tag is-success is-light">Lecture</span></td>
  <td>
    <strong>Optional Reading 1:</strong> <a href="https://sites.google.com/berkeley.edu/mpc-lab/mpc-course-material" target="_blank">Predictive Control for Linear and Hybrid Systems. Borrelli, Bemporad, Morari (2016)</a><br>
    <strong>Optional Reading 2:</strong> <a href="https://lavalle.pl/planning/" target="_blank">Planning Algorithms. LaValle (2006)</a>
  </td>
</tr>

<tr class="wed-row">
  <td>3</td>
  <td>Sep 16</td>
  <td>5</td>
  <td>Robot safety I: Operational design domain, safety filters, HJ reachability <br>
  <a href="https://drive.google.com/file/d/1a0iSxLU_EJ-27Prf601etivtCIBSnI-6/view?usp=sharing" target="_blank">[Slides]</a>
  </td>
  <td><span class="tag is-success is-light">Lecture</span>
  </td>
  <td>
    <strong>Required Reading:</strong> <a href="https://www.annualreviews.org/content/journals/10.1146/annurev-control-071723-102940" target="_blank">The Safety Filter: A Unified View of Safety-Critical Control in Autonomous Systems. Hsu et al. (2024)</a><br>
    <strong>Optional Reading:</strong> <a href="https://arxiv.org/abs/2611.07537" target="_blank">Unified Overview of Safety Certificate Functions: Techniques from Hamilton-Jacobi Reachability and Control Barrier Functions. Wang et al. (2026)</a>
    
  </td>
</tr>

<tr class="mon-row">
  <td>4</td>
  <td>Sep 21</td>
  <td>6</td>
  <td>Robot safety II: CBFs, rollout/gameplay filters, unified safety filter theory <br>
  <a href="https://drive.google.com/file/d/1a0iSxLU_EJ-27Prf601etivtCIBSnI-6/view?usp=sharing" target="_blank">[Slides]</a>
  </td>
  <td>
    <span class="tag is-success is-light">Lecture</span><br>
    <span class="tag is-warning is-light">Debate</span><br>
    <!-- <br><span class="tag is-primary is-light">Code demo</span> -->
  </td>
  <td>
    <strong>Debate Proposition:</strong> A robot that fails less often than humans performing the same type of task should be considered safe enough for deployment.<br>
    <!-- <strong>Code Demo:</strong> Safety Filters<br> -->
    <strong>Required Reading:</strong> <a href="https://arxiv.org/pdf/1903.11199" target="_blank">Control Barrier Functions: Theory and Applications. Ames et al. (2019)</a><br>
    <strong>Optional Reading:</strong> <a href="https://arxiv.org/pdf/1905.10691" target="_blank">Safe Reinforcement Learning with Nonlinear Dynamics via Model Predictive Shielding. Bastani (2020)</a><br>
  </td>
</tr>

<tr class="wed-row">
  <td>4</td>
  <td>Sep 23</td>
  <td>7</td>
  <td>Emerging topics in robot safety and risks</td>
  <td><span class="tag is-light">Paper discussion</span></td>
  <td>
    <strong>Paper 1:</strong> <a href="https://arxiv.org/abs/2502.00935" target="_blank">Generalizing Safety Beyond Collision-Avoidance via Latent-Space Reachability Analysis. Nakamura et al. (2025)</a><br>
    <strong>Paper 2:</strong> <a href="http://proceedings.mlr.press/v37/sui15.pdf" target="_blank">Safe Exploration for Optimization with Gaussian Processes. Sui et al. (2015)</a><br>
    <strong>Paper 3:</strong> <a href="https://arxiv.org/pdf/1710.11040" target="_blank">How Should a Robot Assess Risk? Towards an Axiomatic Theory of Risk in Robotics. Majumdar et al. (2017)</a>
  </td>
</tr>

<tr class="mon-row">
  <td>5</td>
  <td>Sep 28</td>
  <td>8</td>
  <td><a href="https://buzinguyen.com/" target="_blank">Duy P. Nguyen</a> (Waymo): Scaling safe RL for high-dimensional robotic systems</td>
  <td>
    <span class="tag is-success">Guest Lecture</span><br>
    <span class="tag is-info is-light">HW release</span>
  </td>
  <td>
  <strong>Homework 1:</strong> Dynamics, Uncertainty, Optimal Control, and Motion Planning
  </td>
</tr>

<!-- ── Module II ── -->
<tr class="has-background-warning-light">
  <td colspan="6"><strong>Module II: The Game Theory of Human-Robot Interaction</strong></td>
</tr>

<tr class="wed-row">
  <td>5</td>
  <td>Sep 30</td>
  <td>9</td>
  <td>Introduction to dynamic game theory
  <br>
  <a href="https://drive.google.com/file/d/1_FXVJ0oZOB1GljIyG7MQXkzXvCo9rKip/view?usp=drive_link" target="_blank">[Slides]</a>
  </td>
  <td>
    <span class="tag is-success is-light">Lecture</span>
    <!-- <br><span class="tag is-primary is-light">Code demo</span> -->
  </td>
  <td>
    <!-- <strong>Code Demo:</strong> ILQGames, KLGames<br> -->
    <strong>Required Reading:</strong> <a href="https://ieeexplore.ieee.org/abstract/document/9197129" target="_blank">Efficient Iterative Linear-Quadratic Approximations for Nonlinear Multi-Player General-Sum Differential Games. Fridovich-Keil et al. (2020)</a><br>
    <!-- <strong>Optional Reading 1:</strong> <a href="https://epubs.siam.org/doi/book/10.1137/1.9781611971132" target="_blank">Dynamic Noncooperative Game Theory. Başar and Olsder (1998)</a><br>
    <strong>Optional Reading 2:</strong> <a href="https://clearoboticslab.github.io/books/" target="_blank">Smooth Game Theory. Fridovich-Keil et al. (2024)</a><br> -->
    <strong>Optional Reading:</strong> <a href="https://arxiv.org/abs/2402.14174" target="_blank">Blending Data-Driven Priors in Dynamic Games. Lidard et al. (2024)</a>
  </td>
</tr>

<tr class="mon-row">
  <td>6</td>
  <td>Oct 5</td>
  <td>10</td>
  <td><a href="https://allenzren.github.io/" target="_blank">Allen Z. Ren</a> (Physical Intelligence): Diverse context and experience unlocks generalization in the physical world
  <br>
  <a href="https://www.youtube.com/watch?v=0bYXsxjS8aI" target="_blank">[Recording]</a>
  <div style="margin-top:.5em"><em>Abstract: The pillars of modern machine learning have been the collection of diverse data and the design of informative, transferable input and output representations. In this talk, I will focus on the first two: data and the input space. In particular, I will discuss how diverse experiences for model training and rich context as model input complement each other, enabling broad generalization in generalist robots. I will center the discussion around PI&rsquo;s line of flagship models, tracing the progression from &pi;0 through &pi;0.5 and &pi;0.6 to &pi;0.7. Through this evolution, I will highlight how our approaches to data and context have changed, and what we have learned about their roles in building increasingly general robot models. I will conclude by discussing what is still missing from today&rsquo;s robot foundation models and offer a glimpse into ongoing efforts at PI to address these gaps.</em></div>
  </td>
  <td>
    <span class="tag is-success">Guest Lecture</span><br>
    <span class="tag is-warning">Project proposal due</span>
  </td>
  <td>
    <strong>Required Reading:</strong> <a href="https://arxiv.org/abs/2410.24164" target="_blank">&pi;0: A Vision-Language-Action Flow Model for General Robot Control. Black et al. (2024)</a><br>
    <strong>Optional Reading:</strong> <a href="https://arxiv.org/abs/2504.16054" target="_blank">&pi;0.5: A Vision-Language-Action Model with Open-World Generalization. Black et al. (2025)</a><br>
    <!-- <strong>Paper 1:</strong> <a href="https://arxiv.org/abs/2111.03205" target="_blank">LILA: Language-Informed Latent Actions. Karamcheti et al. (2021)</a><br> -->
    <!-- <strong>Paper 3:</strong> <a href="https://arxiv.org/abs/2403.15959" target="_blank">Risk-Calibrated Human-Robot Interaction via Set-Valued Intent Prediction. Lidard et al. (2024)</a> -->
  </td>
</tr>

<tr class="wed-row">
  <td>6</td>
  <td>Oct 7</td>
  <td>11</td>
  <td>Human-robot interaction as a dynamic game
  <br>
  <a href="https://drive.google.com/file/d/1_FXVJ0oZOB1GljIyG7MQXkzXvCo9rKip/view?usp=drive_link" target="_blank">[Slides]</a>
  </td>
  <td>
    <span class="tag is-success is-light">Lecture</span><br>
    <span class="tag is-warning is-light">Debate</span>
  </td>
  <td>
    <strong>Debate Proposition:</strong> Learning-based methods (e.g., RL) are more useful than optimization-based methods (e.g., MPC) for deploying robots around people.<br>
    <strong>Required Reading:</strong> <a href="https://web.archive.org/web/20220218155452id_/http://www.roboticsproceedings.org/rss12/p29.pdf" target="_blank">Planning for Autonomous Cars that Leverage Effects on Human Actions. Sadigh et al. (2018)</a><br>
    <!-- <strong>Optional Reading 1:</strong> <a href="https://psycnet.apa.org/record/1960-03588-000" target="_blank">Individual Choice Behavior. Luce (1959)</a><br> -->
    <strong>Optional Reading 1:</strong> <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4137788/" target="_blank">Understanding the Intentions of Others: Re-Enactment of Intended Acts by 18-Month-Old Children. Meltzoff (1995)</a><br>
    <strong>Optional Reading 2:</strong> <a href="https://arxiv.org/pdf/2302.00171" target="_blank">Active uncertainty reduction for safe and efficient interaction planning: A shielding-aware dual control approach. Hu et al. (2024)</a>
  </td>
</tr>

<!-- <tr>
  <td>5</td>
  <td>Sep 30</td>
  <td>9</td>
  <td>Predicting human intent and motion</td>
  <td>
    <span class="tag is-success is-light">Lecture</span><br>
    <span class="tag is-info">HW due</span>
  </td>
  <td>
    <strong>Required Reading 1:</strong> <a href="https://arxiv.org/abs/1806.00109" target="_blank">Probabilistically Safe Robot Planning with Confidence-Based Human Predictions. Fisac et al. (2018)</a><br>
    <strong>Required Reading 2:</strong> <a href="https://arxiv.org/pdf/2001.04465" target="_blank">LESS is More: Rethinking Probabilistic Models of Human Behavior. Bobu et al. (2020)</a><br>
    <strong>Optional Reading:</strong> <a href="https://proceedings.neurips.cc/paper_files/paper/2022/hash/2ab47c960bfee4f86dfc362f26ad066a-Abstract-Conference.html" target="_blank">Motion Transformer with Global Intention Localization and Local Movement Refinement. Shi et al. (2022)</a>
  </td>
</tr> -->



<tr class="mon-row">
  <td>7</td>
  <td>Oct 12</td>
  <td>12</td>
  <td>Safe and efficient HRI
  <br>
  <a href="https://drive.google.com/file/d/1K2yRUkYuDmh-hJwYVUfv2T_MLc64q9L1/view?usp=sharing" target="_blank">[Slides]</a>
  </td>
  <td>
    <span class="tag is-success is-light">Lecture</span><br>
  </td>
  <td>
    <strong>Required Reading 1:</strong> <a href="https://proceedings.mlr.press/v229/hu23b.html" target="_blank">Deception Game: Closing the Safety-Learning Loop in Interactive Robot Autonomy. Hu et al. (2023)</a><br>
    <strong>Required Reading 2:</strong> <a href="https://www.roboticsproceedings.org/rss21/p093.pdf" target="_blank">Safety with Agency: Human-Centered Safety Filter with Application to AI-Assisted Motorsports. Oh et al. (2025)</a><br>
    <strong>Optional Reading:</strong> <a href="https://arxiv.org/pdf/2012.03390.pdf" target="_blank">On Infusing Reachability-Based Safety Assurance within Planning Frameworks for Human-Robot Vehicle Interactions. Leung et al. (2020)</a><br>
  </td>
</tr>

<tr class="wed-row">
  <td>7</td>
  <td>Oct 14</td>
  <td>13</td>
  <td>Cooperative games I: Schelling equilibrium, cognitive hierarchy
  <br>
  <a href="https://drive.google.com/file/d/1UxsiD1uiWCVTQRJqUULvFH6V1CMa_O03/view?usp=sharing" target="_blank">[Slides]</a>
  <br>
  <a href="/teaching/HCR/game/" target="_blank">[Game link - student]</a> <a href="/teaching/HCR/game/?instructor" target="_blank">[Game link - instructor]</a>
  </td>
  <td>
    <span class="tag is-success is-light">Lecture</span><br>
    <span class="tag is-warning is-light">Debate</span></td>
  <td>
    <strong>Debate Proposition:</strong> We can never enforce absolute (i.e., 100%) safety for human-robot interaction.<br>
    <strong>Required Reading 1:</strong> <a href="https://proceedings.neurips.cc/paper_files/paper/2016/hash/c3395dd46c34fa7fd8d729d8cf88b7a8-Abstract.html" target="_blank">Cooperative Inverse Reinforcement Learning. Hadfield-Menell et al. (2016)</a><br>
    <strong>Required Reading 2:</strong> <a href="https://arxiv.org/abs/1707.06354" target="_blank">Pragmatic-Pedagogic Value Alignment. Fisac et al. (2017)</a><br>
    <strong>Optional Reading:</strong> <a href="https://arxiv.org/abs/2504.07091" target="_blank">AssistanceZero: Scalably Solving Assistance Games. Laidlaw et al. (2025)</a>
  </td>
</tr>

<tr class="mon-row">
  <td>8</td>
  <td>Oct 19</td>
  <td>14</td>
  <td>Planning with human internal states</td>
  <td><span class="tag is-light">Paper discussion</span></td>
  <td>
    <strong>Paper 1:</strong> <a href="https://arxiv.org/pdf/2304.05483" target="_blank">Contingency Games for Multi-Agent Interaction. Peters et al. (2024)</a><br>
    <strong>Paper 2:</strong> <a href="https://arxiv.org/pdf/2005.14549" target="_blank">Improving Automated Driving through POMDP Planning with Human Internal States. Sunberg and Kochenderfer (2022)</a><br>
    <strong>Paper 3:</strong> <a href="https://arxiv.org/abs/1806.00109" target="_blank">Probabilistically Safe Robot Planning with Confidence-Based Human Predictions. Fisac et al. (2018)</a>
  </td>
</tr>



<!-- ── Module III ── -->
<tr class="has-background-success-light">
  <td colspan="6"><strong>Module III: Robots that Learn to Safely Work with Humans</strong></td>
</tr>

<!-- <tr>
  <td>8</td>
  <td>Oct 19</td>
  <td>14</td>
  <td>Robot learning basics: model-free/model-based RL, imitation learning, diffusion policy</td>
  <td>
    <span class="tag is-success is-light">Lecture</span><br>
    <span class="tag is-info">HW due</span>
  </td>
  <td>
    <strong>Required Reading 1:</strong> <a href="https://arxiv.org/pdf/1801.01290.pdf" target="_blank">Soft Actor-Critic: Off-Policy Maximum Entropy Deep Reinforcement Learning with a Stochastic Actor. Haarnoja et al. (2018)</a><br>
    <strong>Required Reading 2:</strong> <a href="https://arxiv.org/pdf/2301.04104" target="_blank">Mastering Diverse Domains through World Models. Hafner et al. (2023)</a><br>
    <strong>Required Reading 3:</strong> <a href="https://journals.sagepub.com/doi/full/10.1177/02783649241273668" target="_blank">Diffusion Policy: Visuomotor Policy Learning via Action Diffusion. Chi et al. (2024)</a>
  </td>
</tr> -->



<tr class="wed-row">
  <td>8</td>
  <td>Oct 21</td>
  <td>15</td>
  <td>Safe robot learning I: Multi-agent RL, safe RL, learning-based HJ reachability, adversarial RL
  <br>
  <a href="https://drive.google.com/file/d/1Tf018nrO43dI-FB_hSMvA-SkNlDKe1Az/view?usp=sharing" target="_blank">[Slides]</a>
  </td>
  <td><span class="tag is-success is-light">Lecture</span></td>
  <td>
    <strong>Required Reading 1:</strong> <a href="https://ieeexplore.ieee.org/abstract/document/8794107" target="_blank">Bridging Hamilton-Jacobi Safety Analysis and Reinforcement Learning. Fisac et al. (2019)</a><br>
    <strong>Required Reading 2:</strong> <a href="https://arxiv.org/abs/2011.02082" target="_blank">DeepReach: A Deep Learning Approach to High-Dimensional Reachability. Bansal and Tomlin (2020)</a><br>
    <strong>Required Reading 3:</strong> <a href="https://arxiv.org/abs/1703.02702" target="_blank">Robust Adversarial Reinforcement Learning. Pinto et al. (2017)</a><br>
    <strong>Optional Reading 1:</strong> <a href="https://ieeexplore.ieee.org/abstract/document/9303785" target="_blank">Learning Control Barrier Functions from Expert Demonstrations. Robey et al. (2020)</a><br>
    <strong>Optional Reading 2:</strong> <a href="https://arxiv.org/abs/2409.13867" target="_blank">MAGICS: Adversarial RL with Minimax Actors Guided by Implicit Critic Stackelberg. Wang et al. (2024)</a>
  </td>
</tr>

<tr class="mon-row">
  <td>9</td>
  <td>Oct 26</td>
  <td>16</td>
  <td>Safe robot learning II: RL with safety filters, verification of learned policies
  <br>
  <a href="https://drive.google.com/file/d/1Tf018nrO43dI-FB_hSMvA-SkNlDKe1Az/view?usp=sharing" target="_blank">[Slides]</a>
  </td>
  <td><span class="tag is-success is-light">Lecture</span><br>
  <span class="tag is-info is-light">HW release</span>
  </td>
  <td>
    <strong>Required Reading 1:</strong> <a href="https://arxiv.org/abs/2510.18082" target="_blank">Provably Optimal Reinforcement Learning under Safety Filtering. Oh et al. (2025)</a><br>
    <strong>Required Reading 2:</strong> <a href="https://sia-lab-git.github.io/Verification_of_Neural_Reachable_Tubes.pdf" target="_blank">Verification of Neural Reachable Tubes via Scenario Optimization and Conformal Prediction. Lin and Bansal (2024)</a><br>
    <strong>Required Reading 3:</strong> <a href="https://www.annualreviews.org/content/journals/10.1146/annurev-control-042920-020211" target="_blank">Safe Learning in Robotics: From Learning-Based Control to Safe Reinforcement Learning. Brunke et al. (2022)</a><br>
    <strong>Optional Reading:</strong> <a href="https://ieeexplore.ieee.org/abstract/document/9301422" target="_blank">Safety Verification and Robustness Analysis of Neural Networks via Quadratic Constraints and Semidefinite Programming. Fazlyab et al. (2020)</a><br>
    <strong>Homework 2:</strong> Robot Safety, Dynamic Games, Safe Learning, and Verification
  </td>
</tr>

<tr class="wed-row">
  <td>9</td>
  <td>Oct 28</td>
  <td>17</td>
  <td><a href="https://nandantumu.com/" target="_blank">Nandan Tumu</a> (NEC Labs): Conformal Prediction for Trustworthy Robot Learning
  <br>
  <a href="https://www.youtube.com/watch?v=J6UPth_hTJE" target="_blank">[Recording]</a>
  <div style="margin-top:.5em"><em>Abstract: In this lecture, we will cover the basics of Conformal Prediction, and its' applications in robotics. We will address approaches to address uncertainty in robotic sensing, perception, and safety, and the conditions required to achieve safety guarantees with conformal methods. By the end of this lecture, the student should come away with an understanding of the potential and limitations of Conformal Prediction in robotics.</em></div>
  </td>
  <td>
    <span class="tag is-success">Guest Lecture</span><br>
  </td>
  <td>
  </td>
</tr>

<tr class="mon-row">
  <td>10</td>
  <td>Nov 2</td>
  <td>18</td>
  <td>Cooperative games II: Assistance games, pragmatic-pedagogic equilibrium
  <br>
  <a href="https://drive.google.com/file/d/1UxsiD1uiWCVTQRJqUULvFH6V1CMa_O03/view?usp=sharing" target="_blank">[Slides]</a>
  </td>
  <!-- <td>Inverse RL and games</td> -->
  <td>
    <span class="tag is-success is-light">Lecture</span><br>
    <span class="tag is-warning is-light">Debate</span><br>
  </td>
  <td>
    <strong>Debate Proposition:</strong> Safe (reinforcement) learning is fundamentally Mission Impossible for robots in real-world deployment.<br>
    <strong>Required Reading:</strong> <a href="https://ai.stanford.edu/~amaas/papers/amaas_aaai.pdf" target="_blank">Maximum Entropy Inverse Reinforcement Learning. Ziebart et al. (2008)</a><br>
    <strong>Optional Reading:</strong> <a href="https://arxiv.org/abs/2106.03611" target="_blank">Inferring Objectives in Continuous Dynamic Games from Noise-Corrupted Partial State Observations. Peters et al. (2021)</a><br>
  </td>
</tr>

<!-- <tr>
  <td>10</td>
  <td>Nov 2</td>
  <td>18</td>
  <td>Learning rewards</td>
  <td><span class="tag is-light">Paper discussion</span></td>
  <td>
    <strong>Paper 1:</strong> <a href="https://arxiv.org/abs/1910.04365" target="_blank">Asking Easy Questions: A User-Friendly Approach to Active Reward Learning. Biyik et al. (2019)</a><br>
    <strong>Paper 2:</strong> <a href="https://arxiv.org/abs/2002.04833" target="_blank">Reward-Rational (Implicit) Choice: A Unifying Formalism for Reward Learning. Jeon et al. (2020)</a><br>
    <strong>Paper 3:</strong> <a href="https://arxiv.org/abs/2106.03611" target="_blank">Inferring Objectives in Continuous Dynamic Games from Noise-Corrupted Partial State Observations. Peters et al. (2021)</a>
  </td>
</tr> -->

<tr class="wed-row">
  <td>10</td>
  <td>Nov 4</td>
  <td>19</td>
  <td>Robot safety in the LLM era</td>
  <td><span class="tag is-light">Paper discussion</span><br>
  </td>
  <td>
    <strong>Paper 1:</strong> <a href="https://arxiv.org/abs/2503.07885" target="_blank">Safety Guardrails for LLM-Enabled Robots. Ravichandran et al. (2025)</a><br>
    <strong>Paper 2:</strong> <a href="https://arxiv.org/pdf/2407.08735" target="_blank">Real-Time Anomaly Detection and Reactive Planning with Large Language Models. Sinha et al. (2024)</a><br>
    <!-- <strong>Paper 2:</strong> <a href="https://arxiv.org/abs/2402.17747" target="_blank">When Your AIs Deceive You: Challenges of Partial Observability in Reinforcement Learning from Human Feedback. Lang et al. (2024)</a><br> -->
    <strong>Paper 3:</strong> <a href="https://arxiv.org/abs/2307.01928" target="_blank">Robots That Ask For Help: Uncertainty Alignment for Large Language Model Planners. Ren et al. (2023)</a>
  </td>
</tr>

<!-- ── Module IV ── -->
<tr class="has-background-danger-light">
  <td colspan="6"><strong>Module IV: Robots that Help Humans Learn</strong></td>
</tr>

<tr class="mon-row">
  <td>11</td>
  <td>Nov 9</td>
  <td>20</td>
  <td>Legibility and predictability
  <br>
  <a href="https://drive.google.com/file/d/1UxsiD1uiWCVTQRJqUULvFH6V1CMa_O03/view?usp=sharing" target="_blank">[Slides]</a>
  </td>
  <td>
    <span class="tag is-success is-light">Lecture</span><br>
    <span class="tag is-warning is-light">Debate</span>
    <!-- <span class="tag is-info">HW due</span> -->
  </td>
  <td>
    <strong>Debate Proposition:</strong> Zero-sum games are a useful abstraction of safe robot operation in uncertain, human-populated environments.<br>
    <strong>Required Reading 1:</strong> <a href="https://ieeexplore.ieee.org/abstract/document/6483603" target="_blank">Legibility and Predictability of Robot Motion. Dragan et al. (2013)</a><br>
    <strong>Required Reading 2:</strong> <a href="https://www.science.org/doi/10.1126/scirobotics.aea7897" target="_blank">“Data Will Solve Robotics and Automation: True or false?”: A Debate. Amato et al. (2025)</a>
  </td>
</tr>

<tr class="wed-row">
  <td>11</td>
  <td>Nov 11</td>
  <td>21</td>
  <td>Midterm "mini-conference": 2-min lightning talks</td>
  <td>
    <span class="tag is-danger is-light">Lightning talks</span><br>
    <span class="tag is-warning">Midterm report due</span>
  </td>
  <td></td>
</tr>

<tr class="mon-row">
  <td>12</td>
  <td>Nov 16</td>
  <td>22</td>
  <td>AI coaching
  <br>
  <a href="https://drive.google.com/file/d/1ZLA9Q5XFfa0I_E5Szy6aUjOWy3fL2GAP/view?usp=sharing" target="_blank">[Slides]</a>
  </td>
  <td>
    <span class="tag is-success is-light">Lecture</span><br>
    <span class="tag is-warning is-light">Debate</span>
  </td>
  <td>
    <strong>Debate Proposition:</strong> Explicit representations of human skill level and productive failures are both essential for a robot coach to effectively teach humans.<br>
    <strong>Required Reading:</strong> <a href="https://arxiv.org/pdf/2606.25337" target="_blank">AI Coaching for Accelerating Human Skill Development with Reinforcement Learning. Wang et al. (2026)</a><br>
    <strong>Optional Reading 1:</strong> <a href="https://www.annualreviews.org/content/journals/10.1146/annurev-psych-010416-044022" target="_blank">Learning from Errors. Metcalfe (2017)</a><br>
    <strong>Optional Reading 2:</strong> <a href="https://academics.hamilton.edu/documents/themundanityofexcellence.pdf" target="_blank">The Mundanity of Excellence. Chambliss (1989)</a>
  </td>
</tr>

<tr class="wed-row">
  <td>12</td>
  <td>Nov 18</td>
  <td>23</td>
  <td><a href="https://kaiquliang.github.io/" target="_blank">Kaiqu Liang</a> (Princeton/Anthropic): RLHF, Human-AI safety</td>
  <td>
    <span class="tag is-success">Guest Lecture</span><br>
  </td>
  <td>
    <strong>Required Reading 1:</strong> <a href="https://arxiv.org/abs/1706.03741" target="_blank">Deep Reinforcement Learning from Human Preferences. Christiano et al. (2017)</a><br>
    <strong>Required Reading 2:</strong> <a href="https://aclanthology.org/2026.findings-acl.556.pdf" target="_blank">RLHS: Mitigating Misalignment in RLHF with Hindsight Simulation. Liang et al. (2026)</a><br>
    <strong>Optional Reading 1:</strong> <a href="https://arxiv.org/abs/2405.09794" target="_blank">Human-AI Safety: A Descendant of Generative AI and Control Systems Safety. Bajcsy and Fisac (2024)</a><br>
    <strong>Optional Reading 2:</strong> <a href="https://arxiv.org/abs/2510.13727" target="_blank">From Refusal to Recovery: A Control-Theoretic Approach to Generative AI Guardrails. Pandya et al. (2025)</a><br>
    <strong>Optional Reading 3:</strong> <a href="https://arxiv.org/abs/2307.15217" target="_blank">Open Problems and Fundamental Limitations of Reinforcement Learning from Human Feedback. Casper et al. (2023)</a>
  </td>
</tr>

<tr class="mon-row">
  <td>13</td>
  <td>Nov 23</td>
  <td></td>
  <td><em>Fall Recess 🏖️</em></td>
  <td></td>
  <td></td>
</tr>

<tr class="wed-row">
  <td>13</td>
  <td>Nov 25</td>
  <td></td>
  <td><em>Fall Recess 🏖️</em></td>
  <td></td>
  <td></td>
</tr>

<tr class="mon-row">
  <td>14</td>
  <td>Nov 30</td>
  <td>24</td>
  <td>Robots that assist and teach</td>
  <td><span class="tag is-light">Paper discussion</span></td>
  <td>
    <strong>Paper 1:</strong> <a href="https://openreview.net/pdf?id=adf3pO9baG" target="_blank">Dreaming to Assist: Learning to Align with Human Objectives for Shared Control in High-Speed Racing. DeCastro et al. (2024)</a><br>
    <strong>Paper 2:</strong> <a href="https://arxiv.org/pdf/2605.20355" target="_blank">Proximal State Nudging: Reducing Skill Atrophy from AI Assistance. Srivastava et al. (2026)</a><br>
    <!-- <strong>Paper 2:</strong> <a href="https://arxiv.org/pdf/2410.01608" target="_blank">Computational Teaching for Driving via Multi-Task Imitation Learning. Gopinath et al. (2024)</a><br> -->
    <strong>Paper 3:</strong> <a href="https://arxiv.org/pdf/2606.25224" target="_blank">Spatio-Temporal Retrieval-based Priors for Adaptive Computational Teaching in Driving. Gopinath et al. (2026)</a>
  </td>
</tr>

<tr class="wed-row">
  <td>14</td>
  <td>Dec 2</td>
  <td>25</td>
  <td>Course wrap-up</td>
  <td>
    <span class="tag is-success is-light">Lecture</span><br>
    <span class="tag is-warning is-light">Debate</span>
  </td>
  <td>
    <strong>Debate Proposition:</strong> With enough data we can solve safety and alignment in human-centered robotics.
  </td>
</tr>

<tr class="mon-row">
  <td>15</td>
  <td>Dec 7</td>
  <td>26</td>
  <td>Project Final Presentations 1</td>
  <td><span class="tag is-danger is-light">Project presentation</span></td>
  <td></td>
</tr>

<tr class="wed-row">
  <td>15</td>
  <td>Dec 9</td>
  <td>27</td>
  <td>Project Final Presentations 2</td>
  <td><span class="tag is-danger is-light">Project presentation</span></td>
  <td></td>
</tr>

</tbody>
</table>
</div>


## Acknowledgement

This course is inspired by and partially builds on the following courses:

- Safety-Critical Robotics and AI (taught by Jaime Fernández Fisac), Princeton.
- Interactive Robotics (taught by Andrea Bajcsy), CMU.
- Physical Intelligence (taught by Antonio Loquercio), Penn.
- Model Predictive Control (taught by Manfred Morari), Penn.

