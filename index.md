---
title: "<span class='accent'>Alliance AI Lab</span>"
subtitle: "<span class='accent'>We work on the algorithmic foundations of learning and interaction for <span class='secondary-accent'>safety-assured</span> and <span class='secondary-accent'>collaborative</span> embodied AI systems.</span>"
layout: page
show_sidebar: false
hide_footer: false
hero_video: https://haiminhu.wordpress.com/wp-content/uploads/2026/03/alliance_26.mp4
hero_fallback: img/jhu-homewood.jpg
hero_link: /research/
hero_link_text: Explore Our Work
hero_scrim: false
home: true
---

# About Us
<div class="about-us-block">
  <img src="{{ site.baseurl }}/img/alliance-logo.png" alt="Alliance AI Lab logo" class="about-logo">
  <div class="about-text" markdown="1">
Welcome to the Alliance (Algorithmic Learning and Interaction for Assured & Collaborative Embodied) AI Lab at Johns Hopkins University! Our mission is to enable <span style="color: var(--link); font-weight: 600;">human-centered embodied AI systems</span> that are scalable, verifiable, and trustworthy in real-world settings. Towards this goal, we work on new algorithms, theorems, and systems, drawing on principles from dynamic game theory, reinforcement learning, foundation models, and control-theoretic safety. <span style="color: var(--link); font-weight: 600;">We envision a future where humans and robots learn and grow together.</span>


We are proud to be part of the [Data Science and AI Institute](https://ai.jhu.edu/), [Laboratory for Computational Sensing and Robotics](https://lcsr.jhu.edu/), and [Institute for Assured Autonomy](https://iaa.jhu.edu/) at [Johns Hopkins University](https://www.jhu.edu).
  </div>
</div>

<div class="hero-video-row">
  <div class="hero-side-videos">
    <video class="hero-bg-video" autoplay muted loop playsinline preload="metadata">
      <source src="{{ site.baseurl }}/img/home/sRAS.mp4" type="video/mp4">
    </video>
    <video class="hero-bg-video" autoplay muted loop playsinline preload="metadata">
      <source src="{{ site.baseurl }}/img/home/S2C-quadruped.mp4" type="video/mp4">
    </video>
  </div>

  <div class="hero-video-wrapper" onclick="this.classList.add('is-playing'); this.querySelector('video').play(); document.querySelectorAll('.hero-bg-video').forEach(function(v){ v.pause(); });">
    <video id="hero-main-video" controls playsinline preload="metadata" poster="{{ site.baseurl }}/img/alliance-ai-lab-teaser.jpg" style="width:100%; display:block; border-radius:8px;">
      <source src="https://haiminhu.wordpress.com/wp-content/uploads/2026/03/alliance_ai_lab_haimin_hu.mp4" type="video/mp4">
    </video>
  </div>

  <div class="hero-side-videos">
    <video class="hero-bg-video" autoplay muted loop playsinline preload="metadata">
      <source src="{{ site.baseurl }}/img/home/AIC-short.mp4" type="video/mp4">
    </video>
    <video class="hero-bg-video" autoplay muted loop playsinline preload="metadata">
      <source src="{{ site.baseurl }}/img/home/WPF_combined.mp4" type="video/mp4">
    </video>
  </div>
</div>

<script>
(function () {
  var mainVideo = document.getElementById('hero-main-video');
  if (!mainVideo) return;
  function resumeSideVideos() {
    document.querySelectorAll('.hero-bg-video').forEach(function (v) { v.play(); });
  }
  mainVideo.addEventListener('pause', resumeSideVideos);
  mainVideo.addEventListener('ended', resumeSideVideos);
})();
</script>

# Highlights
{% assign highlights = site.posts
  | where:"featured", true
  | sort: "date"
  | reverse
%}

<div class="columns is-multiline">
  {% for post in highlights %}
    <div class="column is-3-desktop is-6-tablet">
      {% include post-card.html %}
    </div>
  {% endfor %}
</div>


# Memories
{% include photo-flyin.html %}


# News

<ul class="news-list">
  <!-- <li><span class="news-date">Dec 2026</span> <span>The Alliance Lab has received LLM support from OpenAI and Anthropic university programs, and robot donations from Unitree, DeepRobotics, and Wuji. Thank you!</span></li> -->
  <li><span class="news-date">Nov 2026</span> <span>Check out our <a href="https://arxiv.org/abs/2611.07537">comprehensive survey and benchmark on robot safety certificates</a>.</span></li>
  <li><span class="news-date">Nov 2026</span> <span>Prof. Haimin Hu is featured in the <a href="https://www.cs.jhu.edu/news/new-faculty-qa-haimin-hu/">JHU Computer Science New Faculty Q&amp;A</a>.</span></li>
  <li><span class="news-date">Sep 2026</span> <span>New preprints on competitive robotics: <a href="https://alliance-ai.cs.jhu.edu/s2c/">Minimally-Exploitable Policies with Filtered Games</a> and <a href="https://arxiv.org/pdf/2609.19449">Reach-Avoid-Stay CBF</a>.</span></li>
  <li><span class="news-date">Sep 2026</span> <span>The Alliance Lab is affiliated with the <a href="https://roboracer.ai/">RoboRacer Foundation</a>.</span></li>
  <li><span class="news-date">Sep 2026</span> <span>Our <a href="https://ai-coaching-drone-racing.github.io/">AI coaching for FPV drone racing work</a> was accepted to CoRL 2026.</span></li>
  <li><span class="news-date">Aug 2026</span> <span>The inaugural cohort of PhD students, <a href="https://zizhe.io/">Zizhe</a>, <a href="https://danny-zyh.github.io/">Yuanhong</a>, <a href="https://bethalageetachandraraju.github.io/">Geeta</a>, and <a href="https://www.linkedin.com/in/shereiff-garrett-b-s-393429230">Shereiff</a> joined the Alliance Lab. Welcome!</span></li>
  <!-- <li><span class="news-date">Aug 2026</span> <span>The Alliance Lab is selected to join <a href="https://www.apodex.com/frontier-program">the Apodex Frontier Program</a>.</span></li> -->
  <li><span class="news-date">Jul 2026</span> <span>The Alliance Lab is affiliated with <a href="https://iaseai.org/affiliates">the International Association for Safe & Ethical AI (IASEAI)</a>.</span></li>
  <li><span class="news-date">Mar 2026</span> The Alliance Lab website is launched!</li>
</ul>

<div class="linkedin-scroll">

  <div class="linkedin-item">
    <iframe 
      src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7534079236836569090?collapsed=1"
      height="400"
      width="400"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </div>

  <div class="linkedin-item">
    <iframe 
      src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7524213022668681216?collapsed=1"
      height="400"
      width="400"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </div>

  <div class="linkedin-item">
    <iframe 
      src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7517982544219250689?collapsed=1"
      height="400"
      width="400"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </div>

  <div class="linkedin-item">
    <iframe 
      src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7506385924029685760?collapsed=1"
      height="400"
      width="400"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </div>

  <div class="linkedin-item">
    <iframe 
      src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7478139421171834880?collapsed=1"
      height="400"
      width="400"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </div>

  <div class="linkedin-item">
    <iframe 
      src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7463326184215515137?collapsed=1"
      height="400"
      width="400"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </div>

  <div class="linkedin-item">
    <iframe 
      src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7442612359682134016?collapsed=1"
      height="400"
      width="400"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </div>

  <div class="linkedin-item">
    <iframe 
      src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7394439563202482176?collapsed=1"
      height="400"
      width="400"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </div>

  <div class="linkedin-item">
     <iframe 
      src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7366199418154323970?collapsed=1"
      height="400"
      width="400"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </div>
 
  
  <div class="linkedin-item">
    <iframe 
    src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7363672942880137216?collapsed=1"
    height="400"
    width="400"
    frameborder="0"
    allowfullscreen
    ></iframe>
  </div>
 
  
  <div class="linkedin-item">
    <iframe 
    src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7329634207301828608?collapsed=1"
    height="400"
    width="400"
    frameborder="0"
    allowfullscreen
  ></iframe>
  </div>

  <div class="linkedin-item">
    <iframe 
    src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7321707279186079744?collapsed=1"
    height="400"
    width="400"
    frameborder="0"
    allowfullscreen
  ></iframe>
  </div>

</div>
