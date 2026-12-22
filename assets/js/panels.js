/* Shared terminal panels for every page. */
(function () {
  "use strict";

  function statText(key, fallback) {
    var stats = window.LGL_STATS;
    return stats && stats[key] ? stats[key] : fallback;
  }

  var TEMPLATES = {
    about: [
      '<p class="tty-modal__cmd">$ cat about.txt</p>',
      '<p class="tty-note">I have been a gamer for decades. In 2025 I moved my main setup to Linux. One Windows install remains on PC2 for games that do not run yet. I am not a Linux professional, and I am not a developer. I am learning as I go, picking up tips from others, and improving my setup along the way.</p>',
      '<p class="tty-links">',
      '<button type="button" class="tty-command" data-cmd="story">story</button> <span>/</span> ',
      '<button type="button" class="tty-command" data-cmd="ai">ai</button> <span>/</span> ',
      '<button type="button" class="tty-command" data-cmd="disclaimer">disclaimer</button> <span>/</span> ',
      '<button type="button" class="tty-command" data-cmd="contact">contact</button>',
      '</p>'
    ].join(""),

    ai: [
      '<p class="tty-modal__cmd">$ cat ai.txt</p>',
      '<p class="tty-note">I am committed to being open and responsible about how generative AI is used. My goal is to create honest, helpful, and high-quality content that people can trust.</p>',
      '<p class="tty-note">AI is used as a support tool to improve workflow, accessibility, and creativity, while the ideas, opinions, and final output always remain my own.</p>',
      '<p class="tty-note">I believe it is important to be transparent about where and how AI fits into the creative process. Used properly, it can enhance communication and make content clearer and more accessible. Used carelessly, it can damage trust.</p>',
      '<p class="tty-note">This statement exists to make that boundary clear.</p>',

      '<h3 class="tty-ai__heading">Statement</h3>',
      '<p class="tty-note">This channel uses Generative AI as a support tool for writing, accessibility, and small creative tasks.</p>',
      '<p class="tty-note">It does not replace my experience, opinions, or judgement. Everything is reviewed and shaped by me before being published.</p>',

      '<h3 class="tty-ai__heading">Text</h3>',
      '<p class="tty-note">AI may be used to help draft scripts, descriptions, and community posts.</p>',
      '<p class="tty-note">It may also be used to improve clarity for beginner-focused explanations, create subtitles and captions, assist with translations, summarise complex topics in plain English, and help brainstorm video ideas, titles, and thumbnail text.</p>',

      '<h3 class="tty-ai__heading">Images</h3>',
      '<p class="tty-note">Some content on the channel contains AI-generated imagery, mainly the Tux alternative and occasionally parts of a thumbnail.</p>',
      '<p class="tty-note">I manually create the thumbnails and use licensed content from Vecteezy where appropriate.</p>',
      '<p class="tty-note">My channel icon was created using AI with a real photo of me as reference, combined with inspiration from my favourite game, ARC Raiders, to create a stylised identity image.</p>',
      '<p class="tty-note">Any AI-generated imagery is used for creative or illustrative purposes only and is not intended to mislead.</p>',

      '<h3 class="tty-ai__heading">Audio</h3>',
      '<p class="tty-note">I occasionally use AI for audio.</p>',
      '<p class="tty-note">When it is used, it is limited to occasional supporting voice-over lines, small additions or background music.</p>',
      '<p class="tty-note">All main narration and core audio content always comes from me.</p>',
      '<p class="tty-note">Most music used on the channel is licensed through Epidemic Sound. Suno has been used for several tracks and may be used again if something highly specific is required.</p>',
      '<p class="tty-note">I also use Suno for member announcement audio, but only if they are happy for me to do so.</p>',

      '<h3 class="tty-ai__heading">Video</h3>',
      '<p class="tty-note">AI is not used to generate video content on this channel.</p>',
      '<p class="tty-note">All video footage, editing, and final production are created manually by me.</p>',
      '<p class="tty-note">AI is used carefully and transparently to support creativity and workflow efficiency, while the final creative direction, technical accuracy, and personal perspective always remain my own.</p>',

      '<h3 class="tty-ai__heading">Development</h3>',
      '<p class="tty-note">AI is used extensively for my website, my apps and the projects on this site. My apps are created to help improve my workflow. If others use them and they help, that is awesome.</p>',
      '<p class="tty-note">As I am not a developer, I may rely heavily on AI to generate this code. I test the scripts and applications before using them, but I may not fully understand every part of how the code works internally.</p>',
      '<p class="tty-note">AI-generated code is used as a practical tool to build and experiment with solutions on Linux systems.</p>',
      '<p class="tty-note">Any code shared publicly reflects tools that I have personally tested and found useful.</p>',

      '<h3 class="tty-ai__heading">Conclusion</h3>',
      '<p class="tty-note">AI is a tool that helps improve workflow, accessibility, and creativity.</p>',
      '<p class="tty-note">The ideas, opinions, experiences, and responsibility for everything published on this channel remain my own.</p>',
      '<p class="tty-note">Transparency matters, and I believe being open about how AI is used is an important part of maintaining trust with the community.</p>',

      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/ai">cd ~/ai</button> <span class="tty-comment"># full statement page</span></p>'
    ].join(""),

    disclaimer: [
      '<p class="tty-modal__cmd">$ cat disclaimer.txt</p>',
      '<p class="tty-note">All instructions and commands on this site and in the videos are used at your own risk. Linux Gamer Life (LGL) and linuxgamerlife.net accept no responsibility for data loss, system damage, security issues, or any other problems.</p>',
      '<p class="tty-note">Always read and understand commands before running them.</p>',
      '<p class="tty-links"><button type="button" class="tty-command" data-cmd="legal">legal</button></p>'
    ].join(""),

    journey: [
      '<p class="tty-modal__cmd">$ cat journey.log</p>',
      '<div class="tty-row"><span class="tty-key">Before</span><div><h3>Three decades on Windows</h3><p>Gaming, tinkering and the odd fresh install, always with Windows underneath.</p></div></div>',
      '<div class="tty-row"><span class="tty-key">2025</span><div><h3>The switch</h3><p>Moved the main setup to Linux. One Windows install stayed on PC2 for the games that still need it.</p></div></div>',
      '<div class="tty-row"><span class="tty-key">Now</span><div><h3>Fedora and KineticWE</h3><p>Fedora as the base, KineticWE and Noctalia on Wayland, PC2 streaming Windows-only games to PC1, and a Mac for the rare thing that still needs one.</p></div></div>',
      '<div class="tty-row"><span class="tty-key">Sharing</span><div><h3>Recording the process</h3><p>Videos about the wins, the mistakes, the games and the fixes. The tools are a side effect of solving my own problems.</p></div></div>',
      '<p class="tty-quote">I am learning as I go, picking up tips from others, and improving my setup along the way.</p>'
    ].join(""),

    principles: [
      '<p class="tty-modal__cmd">$ cat principles.txt</p>',
      '<p class="tty-note">I create Linux content with four goals in mind. These goals guide everything I do. They keep me focused and ensure the content I produce has purpose.</p>',
      '<ol class="tty-principles">',
      '<li><span>[01]</span><div><h3>Community</h3><p><strong>To build and support an amazing community of people interested in Linux as a gaming platform.</strong></p><p>Games and technology bring us together, but the community is what keeps it alive. I want to create a space where we can share what we have learned, support each other, and enjoy the journey together. A strong community means no one has to figure things out alone.</p></div></li>',
      '<li><span>[02]</span><div><h3>Journey</h3><p><strong>To share my Linux journey with those looking to start their own.</strong></p><p>I have switched my daily setup to Linux and want to show what that really looks like. The journey includes discoveries, mistakes, challenges, and fixes. By sharing my experiences, I hope to make the switch easier for others who are considering taking the same path.</p></div></li>',
      '<li><span>[03]</span><div><h3>Linux gaming</h3><p><strong>To be a voice for Linux gaming from the perspective of a new user.</strong></p><p>Linux gaming has come a long way, but the real experience includes both progress and problems. I want to explore that honestly, showing what works, what does not, and what Linux gaming is really like day to day.</p></div></li>',
      '<li><span>[04]</span><div><h3>Indie games</h3><p><strong>To support indie and AA developers through showcasing how well their games run on Linux.</strong></p><p>Many of the most creative and exciting games come from independent and mid-sized studios. By highlighting their work and giving them visibility, I hope to help more players discover great games while supporting developers who embrace Linux gamers.</p></div></li>',
      '</ol>',
      '<h3 class="tty-ai__heading">Vision</h3>',
      '<p class="tty-note">These four goals drive everything I create. They are about community, freedom, honesty, and supporting the developers helping move gaming forward.</p>'
    ].join(""),

    videos: [
      '<p class="tty-modal__cmd">$ ls ~/videos</p>',
      '<div class="tty-list">',
      '<a class="tty-item" href="https://www.youtube.com/playlist?list=PLLnoZ1SyCjvUGIZjfQHtchwKDyeykM2XX" target="_blank" rel="noopener"><span class="tty-key">01</span><div><h3>I Switched&hellip;</h3><p>The story of leaving Windows after decades, and what actually changed.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://www.youtube.com/playlist?list=PLEzm9EeXX1UE" target="_blank" rel="noopener"><span class="tty-key">02</span><div><h3>Linux Distro Challenge</h3><p>Six distributions, one user, and a fair amount of reinstalling.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://www.youtube.com/playlist?list=PLLnoZ1SyCjvU2zg8ywpO-9kas_RW_iaUb" target="_blank" rel="noopener"><span class="tty-key">03</span><div><h3>Distros for Gaming</h3><p>Gaming-first distros, installed and played one at a time.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://www.youtube.com/playlist?list=PLLnoZ1SyCjvUBa4jyS1V8NI-rJfBiGqrf" target="_blank" rel="noopener"><span class="tty-key">04</span><div><h3>The Great Spin Experiment</h3><p>A desktop environment each episode, judged on how it feels to use.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://www.youtube.com/playlist?list=PLLnoZ1SyCjvXT-6g3-BOXVt5AI6DMKhBF" target="_blank" rel="noopener"><span class="tty-key">05</span><div><h3>Playing Games on Linux</h3><p>Actually playing the games, not just benchmarking them.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://www.youtube.com/playlist?list=PLLnoZ1SyCjvXoLFpuI-TJf-rRPcV4HEk2" target="_blank" rel="noopener"><span class="tty-key">06</span><div><h3>I Installed&hellip;</h3><p>What happens when things get installed: apps, tools and the occasional mess.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://www.youtube.com/playlist?list=PLLnoZ1SyCjvXUoptxPPi5mZBIlWPTyRUS" target="_blank" rel="noopener"><span class="tty-key">07</span><div><h3>Gaming on Linux</h3><p>What gaming on Linux is really like day to day.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://www.youtube.com/playlist?list=PLLnoZ1SyCjvVXZ82NPV_V2l9NR6IoQb8M" target="_blank" rel="noopener"><span class="tty-key">08</span><div><h3>In the Comments Section</h3><p>Answering the questions, corrections and suggestions from the community.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://www.youtube.com/playlist?list=PLLnoZ1SyCjvVTFfZdu8mbn0vjhhSGXOXc" target="_blank" rel="noopener"><span class="tty-key">09</span><div><h3>Indie Spotlight</h3><p>Indie and AA games, tested on Linux and shown off properly.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://www.youtube.com/playlist?list=PLLnoZ1SyCjvVCIleczFlmJUYdDzK1TfUn" target="_blank" rel="noopener"><span class="tty-key">10</span><div><h3>Live Streams</h3><p>Chill Linux streams, archived for background viewing.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all series</span></p>'
    ].join(""),


    community: [
      '<p class="tty-modal__cmd">$ community</p>',
      '<p class="tty-note">Games and technology bring people together, but the community is what keeps it alive. Whether you are here to learn, to help, or just to watch someone break their desktop for science, welcome.</p>',
      '<div class="tty-list">',
      '<a class="tty-item" href="https://www.youtube.com/@LinuxGamerLife" target="_blank" rel="noopener"><span class="tty-key">YT</span><div><h3>YouTube</h3><p>Watch, comment and turn a good question into the next video.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://twitch.tv/linuxgamerlife" target="_blank" rel="noopener"><span class="tty-key">TW</span><div><h3>Twitch</h3><p>Live streams, chat and the occasional desktop disaster.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://kick.com/linuxgamerlife" target="_blank" rel="noopener"><span class="tty-key">KK</span><div><h3>Kick</h3><p>The same streams, for people who prefer Kick.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://github.com/linuxgamerlife" target="_blank" rel="noopener"><span class="tty-key">GH</span><div><h3>GitHub</h3><p>Source, issues and the projects behind the toolkit.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="https://ko-fi.com/linuxgamerlife" target="_blank" rel="noopener"><span class="tty-key">KO</span><div><h3>Ko-fi</h3><p>One-off support for the hardware and the testing time.</p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '</div>',
      '<p class="tty-note">YouTube memberships and Twitch subscriptions also fund the hardware, the software and the time it takes to test things properly.</p>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/community">cd ~/community</button> <span class="tty-comment"># full community page</span></p>'
    ].join(""),

    solus: [
      '<p class="tty-modal__cmd">$ play solus</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/z_SKBA215mA" target="_blank" rel="noopener" aria-label="Watch Solus Linux on YouTube">',
      '<img src="assets/img/videos/solus.jpg" alt="Solus Linux video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">Solus Linux</h3>',
      '<p class="video-card__desc">In this episode, I start a Linux challenge with Solus Linux.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/z_SKBA215mA" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    opensuse: [
      '<p class="tty-modal__cmd">$ play opensuse</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/UNGx4bOb1v0" target="_blank" rel="noopener" aria-label="Watch openSUSE Tumbleweed on YouTube">',
      '<img src="assets/img/videos/opensuse.jpg" alt="openSUSE Tumbleweed video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">openSUSE Tumbleweed</h3>',
      '<p class="video-card__desc">In this video, I dive into OpenSUSE Tumbleweed using the KDE Plasma desktop.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/UNGx4bOb1v0" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    debian: [
      '<p class="tty-modal__cmd">$ play debian</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/FZYt7HV4Io8" target="_blank" rel="noopener" aria-label="Watch Debian 13 on YouTube">',
      '<img src="assets/img/videos/debian.jpg" alt="Debian 13 video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">Debian 13</h3>',
      '<p class="video-card__desc">In this video I install Debian 13 from start to finish and put it through its paces by setting up Steam.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/FZYt7HV4Io8" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    arch: [
      '<p class="tty-modal__cmd">$ play arch</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/0jcEhbwc0cY" target="_blank" rel="noopener" aria-label="Watch Arch Linux on YouTube">',
      '<img src="assets/img/videos/arch.jpg" alt="Arch Linux video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">Arch Linux</h3>',
      '<p class="video-card__desc">Can a beginner really install Arch Linux and get Steam gaming with a controller running in one sitting?</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/0jcEhbwc0cY" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    void: [
      '<p class="tty-modal__cmd">$ play void</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/svQ2Fjsa7v8" target="_blank" rel="noopener" aria-label="Watch Void Linux on YouTube">',
      '<img src="assets/img/videos/void.jpg" alt="Void Linux video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">Void Linux</h3>',
      '<p class="video-card__desc">I try Void Linux to see how easy it is for someone with some technical knowledge to install, update, and run a game on Steam with a controller.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/svQ2Fjsa7v8" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    nixos: [
      '<p class="tty-modal__cmd">$ play nixos</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/NrQ3q0JzV58" target="_blank" rel="noopener" aria-label="Watch NixOS on YouTube">',
      '<img src="assets/img/videos/nixos.jpg" alt="NixOS video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">NixOS</h3>',
      '<p class="video-card__desc">This time I am taking on the final boss, NixOS.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/NrQ3q0JzV58" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    playtron: [
      '<p class="tty-modal__cmd">$ play playtron</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/qzA5ATPBDQI" target="_blank" rel="noopener" aria-label="Watch Playtron on YouTube">',
      '<img src="assets/img/videos/playtron.jpg" alt="Playtron video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">Playtron</h3>',
      '<p class="video-card__desc">It’s designed with handheld users in mind and includes plans to work with anti-cheat developers to make more games playable. In this episode, I go through the full installation, setup, and first impressions. I also see how it handles Steam.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/qzA5ATPBDQI" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    regataos: [
      '<p class="tty-modal__cmd">$ play regataos</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/eQYh7guSwrs" target="_blank" rel="noopener" aria-label="Watch Regata OS on YouTube">',
      '<img src="assets/img/videos/regataos.jpg" alt="Regata OS video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">Regata OS</h3>',
      '<p class="video-card__desc">Today we are trying out Regata OS. It is based on openSUSE and promoted as a system for content creation and gaming.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/eQYh7guSwrs" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    bazzite: [
      '<p class="tty-modal__cmd">$ play bazzite</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/3I30PZoDpl4" target="_blank" rel="noopener" aria-label="Watch Bazzite on YouTube">',
      '<img src="assets/img/videos/bazzite.jpg" alt="Bazzite video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">Bazzite</h3>',
      '<p class="video-card__desc">Bazzite, a Steam Deck style Linux desktop OS designed to bring console like gaming to your PC. I went in expecting a smooth setup, but this one fought me at the very start. Was it user error?</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/3I30PZoDpl4" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    pikaos: [
      '<p class="tty-modal__cmd">$ play pikaos</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/1q0Qeu6C6eQ" target="_blank" rel="noopener" aria-label="Watch PikaOS on YouTube">',
      '<img src="assets/img/videos/pikaos.jpg" alt="PikaOS video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">PikaOS</h3>',
      '<p class="video-card__desc">PikaOS, one of the most talked-about gaming-focused Linux distributions. I wanted to find out how beginner-friendly it really is, from installation and setup to gaming.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/1q0Qeu6C6eQ" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    garuda: [
      '<p class="tty-modal__cmd">$ play garuda</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/7t3ly_gU5Mg" target="_blank" rel="noopener" aria-label="Watch Garuda Linux on YouTube">',
      '<img src="assets/img/videos/garuda.jpg" alt="Garuda Linux video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">Garuda Linux</h3>',
      '<p class="video-card__desc">In this video I try Garuda.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/7t3ly_gU5Mg" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    nobara: [
      '<p class="tty-modal__cmd">$ play nobara</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/5K3nasa9RHw" target="_blank" rel="noopener" aria-label="Watch Nobara Linux on YouTube">',
      '<img src="assets/img/videos/nobara.jpg" alt="Nobara Linux video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">Nobara Linux</h3>',
      '<p class="video-card__desc">In this episode of my Linux gaming distro series, I’m trying Nobara Linux, created by GloriousEggroll.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/5K3nasa9RHw" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    steamos: [
      '<p class="tty-modal__cmd">$ play steamos</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/sIJ4LdsG42E" target="_blank" rel="noopener" aria-label="Watch SteamOS on YouTube">',
      '<img src="assets/img/videos/steamos.jpg" alt="SteamOS video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">SteamOS</h3>',
      '<p class="video-card__desc">This is where it all started for me. I revisited the first Linux gaming distro I ever tried as a Linux daily driver, the one that originally got me curious about Linux gaming.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/sIJ4LdsG42E" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    cachyos: [
      '<p class="tty-modal__cmd">$ play cachyos</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/SVEnq_8AUK8" target="_blank" rel="noopener" aria-label="Watch CachyOS on YouTube">',
      '<img src="assets/img/videos/cachyos.jpg" alt="CachyOS video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux challenge</span>',
      '<h3 class="video-card__title">CachyOS</h3>',
      '<p class="video-card__desc">So many people have been mentioning CachyOS in the comments lately, and one comment even claimed my last Linux gaming distro video was bad because I did not include it in the series. That pushed me to actually look into CachyOS.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/SVEnq_8AUK8" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),

    ubuntu: [
      '<p class="tty-modal__cmd">$ play ubuntu</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/x7thWaJ6t2I" target="_blank" rel="noopener" aria-label="Watch Ubuntu on YouTube">',
      '<img src="assets/img/videos/ubuntu.jpg" alt="Ubuntu video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Opinion</span>',
      '<h3 class="video-card__title">Ubuntu</h3>',
      '<p class="video-card__desc">I didn’t try Ubuntu here. I talk about why I suddenly liked it, because it comes included on so many laptops, and why that is the only way Linux will become mainstream.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/x7thWaJ6t2I" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),


    wayland: [
      '<p class="tty-modal__cmd">$ play wayland</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/WZXW7mfcf8Q" target="_blank" rel="noopener" aria-label="Watch X11 vs Wayland on YouTube">',
      '<img src="assets/img/videos/wayland.jpg" alt="X11 vs Wayland video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux desktop</span>',
      '<h3 class="video-card__title">X11 vs Wayland</h3>',
      '<p class="video-card__desc">Which should I choose? In this video I look at X11 and Wayland for Linux gaming.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/WZXW7mfcf8Q" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),


    x11: [
      '<p class="tty-modal__cmd">$ play x11</p>',
      '<div class="video-card">',
      '<a class="video-card__thumb" href="https://youtu.be/WZXW7mfcf8Q" target="_blank" rel="noopener" aria-label="Watch X11 vs Wayland on YouTube">',
      '<img src="assets/img/videos/wayland.jpg" alt="X11 vs Wayland video thumbnail" loading="lazy">',
      '<span class="video-card__play" aria-hidden="true"></span>',
      '</a>',
      '<div class="video-card__body">',
      '<span class="video-card__tag">Linux desktop</span>',
      '<h3 class="video-card__title">X11 vs Wayland</h3>',
      '<p class="video-card__desc">Which should I choose? In this video I look at X11 and Wayland for Linux gaming.</p>',
      '<a class="btn btn--ghost btn--sm" href="https://youtu.be/WZXW7mfcf8Q" target="_blank" rel="noopener">Watch on YouTube</a>',
      '</div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/videos">cd ~/videos</button> <span class="tty-comment"># all videos</span></p>'
    ].join(""),
    projects: [
      '<p class="tty-modal__cmd">$ ls ~/projects</p>',
      '<p class="tty-note">I am not a developer. These are small tools I made because I needed them, shared in the hope they save someone else a job. They are MIT licensed and used at your own risk.</p>',
      '<p class="tty-note" data-projects-count></p>',
      '<div class="tty-list" data-projects-list></div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/projects">cd ~/projects</button> <span class="tty-comment"># full project page</span></p>'
    ].join(""),

    toolkit: [
      '<p class="tty-modal__cmd">$ cat toolkit.txt</p>',
      '<p class="tty-note">One Copr repo for the LGL desktop apps. Enable it once, then install what you need.</p>',
      '<div class="tty-code-block">',
      '<p class="tty-code" id="toolkit-cmd">sudo dnf copr enable linuxgamerlife/lgl-toolkit<br>sudo dnf install lgl-system-loadout</p>',
      '<button type="button" class="tty-copy" data-copy="#toolkit-cmd">copy</button>',
      '</div>',
      '<p class="tty-more"># in the toolkit</p>',
      '<div class="tty-list">',
      '<a class="tty-item" href="toolkit.html"><span class="tty-key">01</span><div><h3>System Loadout</h3><p>Fedora setup wizard. <span class="tty-comment">lgl-system-loadout</span></p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="toolkit.html"><span class="tty-key">02</span><div><h3>Papercutter</h3><p>Wallpaper editor. <span class="tty-comment">lgl-papercutter</span></p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="toolkit.html"><span class="tty-key">03</span><div><h3>Scheduler Manager</h3><p>sched-ext front end. <span class="tty-comment">lgl-scheduler-manager</span></p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="toolkit.html"><span class="tty-key">04</span><div><h3>Colour Picker</h3><p>Sample and copy colours. <span class="tty-comment">lgl-colour-picker</span></p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="toolkit.html"><span class="tty-key">05</span><div><h3>Emoji Picker</h3><p>Search and copy emoji. <span class="tty-comment">lgl-emoji-picker</span></p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="toolkit.html"><span class="tty-key">06</span><div><h3>DNF Helper</h3><p>Inspect RPM packages and dependencies. <span class="tty-comment">lgl-dnf-helper</span></p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="toolkit.html"><span class="tty-key">07</span><div><h3>Keychron Helper</h3><p>Configure Keychron keyboards. <span class="tty-comment">lgl-keychron-helper</span></p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="toolkit.html"><span class="tty-key">08</span><div><h3>Power Profile Manager</h3><p>Switch tuned profiles. <span class="tty-comment">lgl-powerprofile-manager</span></p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '</div>',
      '<p class="tty-more"># separate repos</p>',
      '<div class="tty-list">',
      '<a class="tty-item" href="toolkit.html"><span class="tty-key">09</span><div><h3>cliamp</h3><p>Terminal music player. <span class="tty-comment">lgl-cliamp</span></p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '<a class="tty-item" href="toolkit.html"><span class="tty-key">10</span><div><h3>VM Curator</h3><p>QEMU/KVM TUI. <span class="tty-comment">lgl-vm-curator</span></p></div><span class="tty-btn" aria-hidden="true">open</span></a>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/toolkit">cd ~/toolkit</button> <span class="tty-comment"># install guide</span></p>'
    ].join(""),

    aboutmysetup: [
      '<p class="tty-modal__cmd">$ aboutmysetup</p>',
      '<p class="tty-note">Build an About My Setup card in 16 answers: distros, desktop, daily tools, devices and phone OS. Add an optional username and export the 4 × 4 card as a PNG.</p>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/aboutmysetup">cd ~/aboutmysetup</button> <span class="tty-comment"># full page</span></p>'
    ].join(""),

    launchcommands: [
      '<p class="tty-modal__cmd">$ launchcommands</p>',
      '<p class="tty-note">Build a Steam launch string: choose flags and environment variables, check for conflicting renderers or vendor options, then copy the output. <span class="tty-comment">Community-reported</span> options are widely used but not vendor-documented.</p>',
      '<div data-launch-app></div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/launchcommands">cd ~/launchcommands</button> <span class="tty-comment"># full page</span></p>'
    ].join(""),

    merch: [
      '<div class="merch-app__head">',
      '<div><p class="tty-modal__cmd">$ merch</p><h3>Linux Gamer Life merch</h3><p>A collection of really amazing LGL products.</p></div>',
      '<a class="btn btn--ghost btn--sm" href="https://merch.linuxgamerlife.net" target="_blank" rel="noopener">Open the full shop</a>',
      '</div>',
      '<article class="merch-product">',
      '<a class="merch-product__image" href="https://merch.linuxgamerlife.net/products/fork-it-and-fix-it" target="_blank" rel="noopener"><img src="assets/img/merch/fork-it-and-fix-it.png" alt="Fork it and Fix it LGL T-shirt" width="1200" height="1600" loading="lazy"></a>',
      '<div class="merch-product__body"><span class="video-card__tag">Featured product</span><h3>Fork it and Fix it</h3><p class="merch-product__price">$21.00 USD</p><p>I say this a lot. Now you can take it with you everywhere you go!</p><a class="btn btn--ghost btn--sm" href="https://merch.linuxgamerlife.net/products/fork-it-and-fix-it" target="_blank" rel="noopener">View product</a></div>',
      '</article>',
      '<p class="tty-more merch-app__link"><a href="https://merch.linuxgamerlife.net" target="_blank" rel="noopener">https://merch.linuxgamerlife.net</a></p>'
    ].join(""),

    discounts: [
      '<p class="tty-modal__cmd">$ cat discounts.txt</p>',
      '<p class="tty-note">Affiliate and referral links. A purchase may earn the channel a commission or credit, at no extra cost to you. Codes, stock and prices can change, so check the final price at the shop.</p>',
      '<div class="tty-list">',
      '<div class="tty-item"><span class="tty-key">01</span><div><h3><a href="https://x.la/@linuxgamerlife/dune-awakening-store" target="_blank" rel="noopener sponsored">Dune: Awakening</a></h3><p>Code AGCO7U · 10% off</p><button type="button" class="tty-copy" data-copy="AGCO7U">copy code</button></div><a class="tty-btn" href="https://x.la/@linuxgamerlife/dune-awakening-store" target="_blank" rel="noopener sponsored">open</a></div>',
      '<div class="tty-item"><span class="tty-key">02</span><div><h3><a href="https://x.la/@linuxgamerlife/conan-exiles" target="_blank" rel="noopener sponsored">Conan Exiles</a></h3><p>Code QOL9UH · 20% off</p><button type="button" class="tty-copy" data-copy="QOL9UH">copy code</button></div><a class="tty-btn" href="https://x.la/@linuxgamerlife/conan-exiles" target="_blank" rel="noopener sponsored">open</a></div>',
      '<div class="tty-item"><span class="tty-key">03</span><div><h3><a href="https://www.keychron.com/?ref=linuxgamerlife" target="_blank" rel="noopener sponsored">Keychron keyboards and mice</a></h3><p>Referral link</p></div><a class="tty-btn" href="https://www.keychron.com/?ref=linuxgamerlife" target="_blank" rel="noopener sponsored">open</a></div>',
      '<div class="tty-item"><span class="tty-key">04</span><div><h3><a href="https://nodecraft.com/r/linuxgamerlife" target="_blank" rel="noopener sponsored">Nodecraft game servers</a></h3><p>30% off</p></div><a class="tty-btn" href="https://nodecraft.com/r/linuxgamerlife" target="_blank" rel="noopener sponsored">open</a></div>',
      '<div class="tty-item"><span class="tty-key">05</span><div><h3><a href="https://www.boot.dev?promo=LINUXGAMERLIFE" target="_blank" rel="noopener sponsored">boot.dev</a></h3><p>25% off with LINUXGAMERLIFE</p><button type="button" class="tty-copy" data-copy="LINUXGAMERLIFE">copy code</button></div><a class="tty-btn" href="https://www.boot.dev?promo=LINUXGAMERLIFE" target="_blank" rel="noopener sponsored">open</a></div>',
      '<div class="tty-item"><span class="tty-key">06</span><div><h3><a href="https://go.getproton.me/SH2Jq" target="_blank" rel="noopener sponsored">Proton VPN</a></h3><p>Referral link</p></div><a class="tty-btn" href="https://go.getproton.me/SH2Jq" target="_blank" rel="noopener sponsored">open</a></div>',
      '</div>',
      '<p class="tty-more"><span class="tty__prompt">lgl@fedora:~$</span> <button type="button" class="tty-command" data-cmd="cd ~/setup">cd ~/setup</button> <span class="tty-comment"># full setup and deals</span></p>'
    ].join(""),

    mainmachine: [
      '<div class="machine-app">',
      '<div class="machine-app__head"><span class="machine-app__badge" aria-hidden="true">PC1</span><div><p class="tty-modal__cmd">$ mainmachine</p><h3>The main machine</h3><p class="machine-app__lede">The daily driver: a 9950X3D build on AM5 that games, records and compiles everything on the channel.</p></div></div>',
      '<dl class="tty-facts">',
      '<div><dt>OS</dt><dd>' + statText("os", "Fedora Linux 45 (Forty Five)") + '</dd></div>',
      '<div><dt>CPU</dt><dd>AMD Ryzen 9 9950X3D</dd></div>',
      '<div><dt>GPU</dt><dd>Radeon RX 9070 XT</dd></div>',
      '<div><dt>Memory</dt><dd>64 GB DDR5</dd></div>',
      '<div><dt>Storage</dt><dd>4TB games / 2TB home / 1TB root</dd></div>',
      '<div><dt>Session</dt><dd>Wayland / KineticWE</dd></div>',
      '</dl>',
      '<p class="machine-app__tags"><span>AM5</span><span>1440p</span><span>KineticWE</span></p>',
      '<a class="btn btn--ghost btn--sm machine-app__link" href="mysetup.html#mainpc-title">Open in Setup</a>',
      '</div>'
    ].join(""),

    pc2: [
      '<div class="machine-app">',
      '<div class="machine-app__head"><span class="machine-app__badge" aria-hidden="true">PC2</span><div><p class="tty-modal__cmd">$ pc2</p><h3>The dual-boot machine</h3><p class="machine-app__lede">An AM4 build that dual-boots Fedora and Windows. Windows is kept for games that do not run on Linux yet, and those games stream to PC1 with Punktfunk over PyroWave.</p></div></div>',
      '<dl class="tty-facts">',
      '<div><dt>CPU</dt><dd>AMD Ryzen 7 5700X3D</dd></div>',
      '<div><dt>GPU</dt><dd>Radeon RX 9060 XT</dd></div>',
      '<div><dt>Memory</dt><dd>64 GB DDR4 3600</dd></div>',
      '<div><dt>Power</dt><dd>ASUS TUF 750W</dd></div>',
      '<div><dt>Platform</dt><dd>AM4</dd></div>',
      '<div><dt>OS</dt><dd>Fedora + Windows</dd></div>',
      '<div><dt>Role</dt><dd>Windows-only games, streamed to PC1</dd></div>',
      '</dl>',
      '<p class="machine-app__tags"><span>AM4</span><span>Dual boot</span><span>Game streaming</span></p>',
      '<a class="btn btn--ghost btn--sm machine-app__link" href="mysetup.html#parts-title">Open in Setup</a>',
      '</div>'
    ].join(""),

    pc3: [
      '<div class="machine-app">',
      '<div class="machine-app__head"><span class="machine-app__badge" aria-hidden="true">PC3</span><div><p class="tty-modal__cmd">$ pc3</p><h3>The test machine</h3><p class="machine-app__lede">The old NSM build, now PC3: an old-parts PC used for distro testing, comparisons and the occasional couch session.</p></div></div>',
      '<dl class="tty-facts">',
      '<div><dt>OS</dt><dd>Whatever is under test</dd></div>',
      '<div><dt>CPU</dt><dd>AMD Ryzen 7 3800X</dd></div>',
      '<div><dt>GPU</dt><dd>Radeon RX 6600 XT</dd></div>',
      '<div><dt>Memory</dt><dd>32 GB DDR4</dd></div>',
      '<div><dt>Power</dt><dd>Corsair CX650</dd></div>',
      '<div><dt>Role</dt><dd>Testing and comparisons</dd></div>',
      '</dl>',
      '<p class="machine-app__tags"><span>Test bed</span><span>1080p</span><span>AM4</span></p>',
      '<a class="btn btn--ghost btn--sm machine-app__link" href="mysetup.html#pc3-title">Open in Setup</a>',
      '</div>'
    ].join(""),

    macmini: [
      '<div class="machine-app">',
      '<div class="machine-app__head"><span class="machine-app__badge" aria-hidden="true">MAC</span><div><p class="tty-modal__cmd">$ macmini</p><h3>The Mac mini</h3><p class="machine-app__lede">The Mac kept around for DaVinci Resolve, Ableton and the occasional task that still needs macOS.</p></div></div>',
      '<dl class="tty-facts">',
      '<div><dt>Model</dt><dd>Mac mini (2024)</dd></div>',
      '<div><dt>Chip</dt><dd>Apple M4</dd></div>',
      '<div><dt>Memory</dt><dd>24 GB unified</dd></div>',
      '<div><dt>OS</dt><dd>macOS Golden Gate 27.1</dd></div>',
      '<div><dt>Role</dt><dd>Resolve and Ableton</dd></div>',
      '</dl>',
      '<p class="machine-app__tags"><span>Apple</span><span>M4</span><span>macOS</span></p>',
      '<a class="btn btn--ghost btn--sm machine-app__link" href="mysetup.html#mac-title">Open in Setup</a>',
      '</div>'
    ].join(""),

    setup: [
      '<p class="tty-modal__cmd">$ cat setup.txt</p>',
      '<dl class="tty-facts">',
      '<div><dt>OS</dt><dd>' + statText("os", "Fedora Linux 45 (Forty Five)") + '</dd></div>',
      '<div><dt>Kernel</dt><dd>' + statText("kernel", "7.3.4-300.fc45.x86_64") + '</dd></div>',
      '<div><dt>CPU</dt><dd>AMD Ryzen 9 9950X3D</dd></div>',
      '<div><dt>GPU</dt><dd>AMD Radeon RX 9070 XT</dd></div>',
      '<div><dt>Memory</dt><dd>64 GB</dd></div>',
      '<div><dt>Session</dt><dd>Wayland / KineticWE</dd></div>',
      '<div><dt>Shell</dt><dd>zsh / kitty</dd></div>',
      '<div><dt>Machines</dt><dd>PC1 / PC2 / PC3 / Mac mini</dd></div>',
      '</dl>',
      '<p class="tty-links">',
      '<button type="button" class="tty-command" data-cmd="cd ~/setup">cd ~/setup</button> <span>/</span> ',
      '<button type="button" class="tty-command" data-cmd="mainmachine">mainmachine</button> <span>/</span> ',
      '<button type="button" class="tty-command" data-cmd="pc2">pc2</button> <span>/</span> ',
      '<button type="button" class="tty-command" data-cmd="pc3">pc3</button> <span>/</span> ',
      '<button type="button" class="tty-command" data-cmd="macmini">macmini</button>',
      '</p>'
    ].join(""),

    contact: [
      '<p class="tty-modal__cmd">$ cat contact.txt</p>',
      '<p class="tty-note">There is no contact form and no mailing list. The quickest way to reach me is on X or Reddit. Bug reports with a clear description and the command you ran are always welcome.</p>',
      '<p class="tty-links">',
      '<button type="button" class="tty-command" data-cmd="x">x</button> <span>/</span> ',
      '<button type="button" class="tty-command" data-cmd="reddit">reddit</button> <span>/</span> ',
      '<button type="button" class="tty-command" data-cmd="github">github</button>',
      '</p>'
    ].join(""),

    tldr: [
      '<p class="tty-modal__cmd">$ cat tldr.txt</p>',
      '<h3 class="tty-community">The short version</h3>',
      '<p class="tty-note">I am not a Linux professional, and I am not a developer. I am learning as I go, using AI tools carefully, picking up tips from other people, and improving my setup along the way. Sometimes I still reach for the Mac for DaVinci Resolve or Ableton, and I know I am lucky to have that option.</p>',
      '<p class="tty-note">This site is about the journey: what works, what does not, and how I deal with the challenges in between. If you are thinking about switching, or you are just curious what gaming and everyday life on Linux is really like, I hope you will stick around.</p>',
      '<p class="tty-note">Happy Linux-ing. lgl</p>'
    ].join(""),

    terminal: '<div class="tty-window__log" data-window-log aria-live="polite"></div>'
  };

  var CONTENT = ["about", "journey", "principles", "videos", "solus", "opensuse", "debian", "arch", "void", "nixos", "playtron", "regataos", "bazzite", "pikaos", "garuda", "nobara", "steamos", "cachyos", "ubuntu", "wayland", "x11", "projects", "toolkit", "aboutmysetup", "launchcommands", "merch", "setup", "mainmachine", "pc2", "pc3", "macmini", "community", "contact", "discounts", "ai", "disclaimer", "tldr", "terminal"];
  var TITLES = { launchcommands: "launch commands", aboutmysetup: "about your setup" };
  var ALIASES = {
    story: "about",
    statement: "ai",
    legal: "disclaimer",
    pc1: "mainmachine",
    testmachine: "pc3",
    nsm: "pc3",
    launch: "launchcommands",
    nix: "nixos",
    regata: "regataos",
    pika: "pikaos",
    steam: "steamos",
    cachy: "cachyos"
  };

  var layer = null;
  var windows = {};
  var windowCount = 0;
  var zCounter = 310;
  var activeWindow = null;

  function ensureLayer() {
    if (layer) return layer;
    layer = document.createElement("div");
    layer.className = "tty-window-layer";
    document.body.appendChild(layer);
    return layer;
  }

  function focusWindow(win) {
    if (!win || !win.root) return;
    activeWindow = win;
    zCounter += 1;
    win.root.style.zIndex = String(zCounter);
    Object.keys(windows).forEach(function (key) {
      windows[key].root.classList.toggle("is-focused", windows[key] === win);
    });
  }

  function topWindow() {
    return Object.keys(windows)
      .map(function (key) { return windows[key]; })
      .sort(function (a, b) { return Number(b.root.style.zIndex) - Number(a.root.style.zIndex); })[0] || null;
  }

  function placeWindow(root) {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var width;
    var height;
    var left;
    var top;

    if (vw <= 700) {
      width = vw - 16;
      height = vh - 16;
      left = 8;
      top = 8;
    } else {
      width = Math.min(980, Math.max(520, vw - 96));
      height = Math.min(720, Math.max(420, vh - 120));
      var step = (windowCount - 1) % 6;
      left = Math.round((vw - width) / 2 + (step - 2.5) * 24);
      top = Math.round((vh - height) / 2 + (step - 2.5) * 20);
      left = Math.max(12, Math.min(left, vw - width - 12));
      top = Math.max(12, Math.min(top, vh - height - 12));
    }

    root.style.width = width + "px";
    root.style.height = height + "px";
    root.style.left = left + "px";
    root.style.top = top + "px";
  }

  function startDrag(win, event) {
    if (event.button !== 0 || event.target.closest("button, a, input, select, textarea")) return;
    if (window.innerWidth <= 700) return;
    event.preventDefault();
    focusWindow(win);

    var root = win.root;
    var rect = root.getBoundingClientRect();
    var offsetX = event.clientX - rect.left;
    var offsetY = event.clientY - rect.top;
    root.classList.add("is-dragging");

    function move(moveEvent) {
      var left = Math.max(0, Math.min(moveEvent.clientX - offsetX, window.innerWidth - root.offsetWidth));
      var top = Math.max(0, Math.min(moveEvent.clientY - offsetY, window.innerHeight - root.offsetHeight));
      root.style.left = Math.round(left) + "px";
      root.style.top = Math.round(top) + "px";
    }

    function up() {
      root.classList.remove("is-dragging");
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
    }

    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
  }

  function startResize(win, event) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    focusWindow(win);

    var root = win.root;
    var rect = root.getBoundingClientRect();
    var startX = event.clientX;
    var startY = event.clientY;
    var startWidth = rect.width;
    var startHeight = rect.height;

    function move(moveEvent) {
      var maxWidth = window.innerWidth - rect.left - 8;
      var maxHeight = window.innerHeight - rect.top - 8;
      var width = Math.max(380, Math.min(startWidth + moveEvent.clientX - startX, maxWidth));
      var height = Math.max(280, Math.min(startHeight + moveEvent.clientY - startY, maxHeight));
      root.style.width = Math.round(width) + "px";
      root.style.height = Math.round(height) + "px";
    }

    function up() {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
    }

    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
  }

  function createWindow(key) {
    ensureLayer();
    windowCount += 1;
    var uid = "tty-window-" + windowCount;

    var root = document.createElement("section");
    root.className = "tty-window";
    root.dataset.panel = key;
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-labelledby", uid + "-title");
    root.innerHTML = [
      '<div class="tty-window__bar" data-drag>',
      '<span class="tty-window__title" id="' + uid + '-title"><span class="tty-window__mark" aria-hidden="true">//</span><span data-window-title>panel</span></span>',
      '<button type="button" class="tty-modal__close" data-close aria-label="Close panel">&times;</button>',
      '</div>',
      '<div class="tty-modal__body" data-window-body></div>',
      '<p class="tty-modal__status" data-window-status aria-live="polite" hidden></p>',
      '<form class="tty-modal__form" data-window-form>',
      '<label class="tty__sr" for="' + uid + '-input">Type exit to close</label>',
      '<span class="tty__prompt" aria-hidden="true">lgl@fedora:~$</span>',
      '<input class="tty-modal__input" id="' + uid + '-input" data-window-input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="exit / esc to close">',
      '</form>',
      '<div class="tty-window__resize" data-resize aria-hidden="true"></div>'
    ].join("");
    placeWindow(root);
    layer.appendChild(root);

    var win = {
      key: key,
      root: root,
      body: root.querySelector("[data-window-body]"),
      logEl: null,
      titleEl: root.querySelector("[data-window-title]"),
      statusEl: root.querySelector("[data-window-status]"),
      form: root.querySelector("[data-window-form]"),
      input: root.querySelector("[data-window-input]"),
      lastFocus: document.activeElement,
      history: [],
      historyIndex: 0,
      completionState: { value: "", matches: [], index: -1 },
      pendingSudo: false,
      closed: false
    };

    root.addEventListener("pointerdown", function () { focusWindow(win); }, true);
    root.addEventListener("focusin", function () { focusWindow(win); });
    root.addEventListener("click", function (event) {
      if (event.target.closest("[data-close]")) {
        closeWindow(win);
        return;
      }
      var commandButton = event.target.closest("[data-cmd]");
      if (commandButton) {
        run(win, commandButton.getAttribute("data-cmd"));
        return;
      }
      if (win.key === "terminal" && !event.target.closest("a, button, input, select, textarea")) {
        var selection = window.getSelection();
        if (!selection || !selection.toString().length) win.input.focus({ preventScroll: true });
      }
    });

    var bar = root.querySelector("[data-drag]");
    bar.addEventListener("pointerdown", function (event) { startDrag(win, event); });
    var resize = root.querySelector("[data-resize]");
    resize.addEventListener("pointerdown", function (event) { startResize(win, event); });

    win.form.noValidate = true;
    win.form.setAttribute("autocomplete", "off");
    win.form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();
      var value = win.input.value;
      win.input.value = "";
      run(win, value);
    });

    win.input.addEventListener("input", function () {
      win.completionState.value = "";
    });

    win.input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        event.stopPropagation();
        if (event.isComposing) return;
        var value = win.input.value;
        win.input.value = "";
        run(win, value);
        return;
      }
      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        if (!win.history.length) return;
        if (event.key === "ArrowUp") {
          win.historyIndex = Math.max(0, win.historyIndex - 1);
        } else {
          win.historyIndex = Math.min(win.history.length, win.historyIndex + 1);
        }
        win.input.value = win.history[win.historyIndex] || "";
        win.completionState.value = "";
        return;
      }
      if (event.key === "Tab") {
        event.preventDefault();
        event.stopPropagation();
        complete(win);
      }
    });

    return win;
  }

  function terminalScroll(win) {
    if (!win || !win.logEl) return;
    win.logEl.scrollTop = win.logEl.scrollHeight;
  }

  function terminalEcho(win, text) {
    if (!win || !win.logEl) return;
    var line = document.createElement("p");
    line.className = "tty-log-line";
    var prompt = document.createElement("span");
    prompt.className = "tty__prompt";
    prompt.textContent = "lgl@fedora:~$";
    line.appendChild(prompt);
    line.appendChild(document.createTextNode(" " + text));
    win.logEl.appendChild(line);
    terminalScroll(win);
  }

  function terminalWrite(win, text, className) {
    if (!win || !win.logEl) return;
    var line = document.createElement("p");
    line.className = "tty-log-line" + (className ? " " + className : "");
    line.textContent = text;
    win.logEl.appendChild(line);
    terminalScroll(win);
  }

  function statusGrid(win, items) {
    if (!win) return;
    var grid = document.createElement("span");
    grid.className = "tty-help-grid";
    items.forEach(function (item) {
      var cell = document.createElement("span");
      cell.textContent = item;
      grid.appendChild(cell);
    });
    if (win.key === "terminal") {
      win.logEl.appendChild(grid);
      terminalScroll(win);
      return;
    }
    win.statusEl.hidden = false;
    win.statusEl.textContent = "";
    win.statusEl.appendChild(grid);
  }

  function status(win, text) {
    if (!win) return;
    if (win.key === "terminal") {
      if (!text) {
        if (win.logEl) win.logEl.replaceChildren();
        return;
      }
      terminalWrite(win, text);
      return;
    }
    if (!text) {
      win.statusEl.hidden = true;
      win.statusEl.textContent = "";
      return;
    }
    win.statusEl.hidden = false;
    win.statusEl.textContent = text;
  }

  function statusLink(win, text, url, label) {
    if (!win) return;
    var link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = label;
    if (win.key === "terminal") {
      var line = document.createElement("p");
      line.className = "tty-log-line";
      line.appendChild(document.createTextNode(text + " "));
      line.appendChild(link);
      win.logEl.appendChild(line);
      terminalScroll(win);
      return;
    }
    win.statusEl.hidden = false;
    win.statusEl.textContent = text + " ";
    win.statusEl.appendChild(link);
  }

  function renderProjects(win) {
    if (!win) return;
    var list = win.body.querySelector("[data-projects-list]");
    var count = win.body.querySelector("[data-projects-count]");
    if (!list) return;
    var data = window.LGL_PROJECTS;
    if (!data || !data.projects) {
      var missing = document.createElement("p");
      missing.className = "tty-note";
      missing.textContent = "Project data could not be loaded.";
      list.replaceWith(missing);
      return;
    }
    var labels = { apps: "Desktop app", setup: "Setup script", desktop: "Desktop", experiments: "Experiment" };
    list.replaceChildren();
    data.projects.forEach(function (project, index) {
      var row = document.createElement("a");
      row.className = "tty-item";
      row.href = project.repo_url || "https://github.com/linuxgamerlife/" + project.repo;
      row.target = "_blank";
      row.rel = "noopener";

      var number = document.createElement("span");
      number.className = "tty-key";
      number.textContent = String(index + 1).padStart(2, "0");

      var bodyEl = document.createElement("div");
      var title = document.createElement("h3");
      title.textContent = project.title;
      var meta = document.createElement("p");
      var text = labels[project.category] || project.category || "";
      if (project.tags && project.tags.length) {
        text += (text ? " / " : "") + project.tags.slice(0, 2).join(", ");
      }
      meta.textContent = text;
      bodyEl.appendChild(title);
      bodyEl.appendChild(meta);

      var arrow = document.createElement("span");
      arrow.className = "tty-btn";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "open";

      row.appendChild(number);
      row.appendChild(bodyEl);
      row.appendChild(arrow);
      list.appendChild(row);
    });
    if (count) count.textContent = data.projects.length + " projects";
  }

  function open(name) {
    var key = ALIASES[name] || name;
    if (!(key in TEMPLATES)) return false;
    if (windows[key]) {
      focusWindow(windows[key]);
      windows[key].input.focus({ preventScroll: true });
      return true;
    }

    var win = createWindow(key);
    windows[key] = win;
    win.titleEl.textContent = TITLES[key] || key;
    win.body.innerHTML = TEMPLATES[key];
    win.logEl = win.body.querySelector("[data-window-log]");
    win.root.classList.toggle("is-terminal", key === "terminal");
    if (key === "terminal") win.input.placeholder = "type help / exit / esc to close";
    if (key === "projects") renderProjects(win);
    if (key === "launchcommands" && window.LGLLaunchApp) {
      window.LGLLaunchApp.mount(win.body.querySelector("[data-launch-app]"));
    }
    focusWindow(win);
    win.body.scrollTop = 0;
    if (win.logEl) win.logEl.scrollTop = 0;
    win.input.value = "";
    win.historyIndex = win.history.length;
    win.completionState.value = "";
    win.pendingSudo = false;
    win.input.focus({ preventScroll: true });
    return true;
  }

  function closeWindow(win) {
    if (!win || win.closed) return;
    var target = win.lastFocus;
    var wasActive = activeWindow === win;
    win.closed = true;
    win.root.remove();
    delete windows[win.key];

    if (!Object.keys(windows).length) {
      if (layer) layer.remove();
      layer = null;
      activeWindow = null;
      var fallback = document.getElementById("tty-input") || document.getElementById("site-tty-input");
      if (target && target.isConnected && typeof target.focus === "function") {
        target.focus({ preventScroll: true });
      } else if (fallback) {
        fallback.focus({ preventScroll: true });
      }
      return;
    }

    if (wasActive) {
      activeWindow = topWindow();
      if (activeWindow) {
        activeWindow.root.classList.add("is-focused");
        activeWindow.input.focus({ preventScroll: true });
      }
    }
  }

  function close() {
    var win = activeWindow || topWindow();
    if (win) closeWindow(win);
  }

  function closeAll() {
    Object.keys(windows).forEach(function (key) { closeWindow(windows[key]); });
  }

  function isOpen() {
    return Object.keys(windows).length > 0;
  }

  function complete(win) {
    if (!win) return;
    var commands = CONTENT.concat([
      "tldr", "exit", "theme", "cd", "story", "contact", "statement", "mainmachine", "pc2", "pc3", "macmini", "legal",
      "help", "man", "ls", "lsblk", "lspci", "clear", "sudo", "rm", "mkdir", "pwd", "echo",
      "doas", "brave", "vivaldi", "helium", "zen", "firefox", "waterfox", "floorp",
      "solus", "opensuse", "debian", "arch", "void", "nix", "nixos",
      "playtron", "regata", "regataos", "bazzite", "pika", "pikaos", "garuda", "nobara", "steam", "steamos", "cachy", "cachyos", "gentoo", "ubuntu", "wayland", "x11",
      "whoami", "cat", "fastfetch", "vim", "nano", "shutdown", "reboot", "apt", "pacman", "dnf", "terminal", "punk"
    ]).concat(Object.keys(window.LGLLinks || {}));
    var result = window.LGLComplete(win.input.value, commands, Object.keys(window.LGLTheme.themes), win.completionState);
    if (!result) return;
    win.input.value = result.value;
    if (result.matches.length > 1) {
      status(win, result.matches.join("  "));
    } else if (win.key !== "terminal") {
      status(win, "");
    }
  }

  function run(win, raw) {
    if (!win) return;
    var value = String(raw || "").trim();
    if (!value) return;
    win.history.push(value);
    win.historyIndex = win.history.length;
    var parts = value.split(/\s+/);
    var name = parts[0].toLowerCase();
    var argument = parts.slice(1).join(" ");
    var key = ALIASES[name] || name;

    if (win.key === "terminal") terminalEcho(win, value);

    if (win.pendingSudo) {
      win.pendingSudo = false;
      if (value.toLowerCase() === "yes") {
        status(win, "sudo: authentication accepted.");
        if (window.LGLHack) window.LGLHack();
        else status(win, "just kidding. this is a static website.");
      } else {
        status(win, "sudo: aborted. probably for the best.");
      }
      return;
    }

    if (name === "sudo") {
      status(win, "We trust you have received the usual lecture from the local System\nAdministrator. It usually boils down to these three things:\n#1) Respect the privacy of others.\n#2) Think before you type.\n#3) With great power comes great responsibility.\ntype yes to continue");
      win.pendingSudo = true;
      return;
    }

    if (name === "rm") {
      if (/(^|\s)-[a-z]*r/i.test(argument)) {
        if (window.LGLJoke) window.LGLJoke("rm -rf /");
        else status(win, "rm: deleting everything in 5... JUST KIDDING.");
      } else {
        status(win, "rm: refusing to delete anything on a website.");
      }
      return;
    }

    if (name === "mkdir") {
      if (window.LGLJoke) window.LGLJoke("mkdir");
      else status(win, "mkdir: creating a very large directory... JUST KIDDING.");
      return;
    }

    if (name === "shutdown") {
      var shutdownHead = "Your pc will shutdown in ";
      if (window.LGLCountdown) {
        window.LGLCountdown(function (count) {
          status(win, shutdownHead + count);
        }, function () {
          status(win, shutdownHead + "shutdown: just kidding. this is a website.");
        });
      }
      return;
    }

    var FUNNY = {
      vim: "you are now trapped in vim. :q! ... just kidding.",
      nano: "nano is not installed. this is a website.",
      reboot: "nice try.",
      apt: "this is a Fedora household.",
      pacman: "wrong distro, but I respect it.",
      dnf: "dnf is not available in this terminal. try the toolkit page."
    };
    if (FUNNY[name]) {
      status(win, FUNNY[name]);
      return;
    }

    if (name === "pwd") {
      status(win, "/home/lgl");
      return;
    }
    if (name === "echo") {
      status(win, argument);
      return;
    }
    if (name === "doas") {
      status(win, window.LGLDoas || "Sorry, cinnamon rolls are out of stock. Please come back later.");
      return;
    }

    if (name === "gentoo") {
      status(win, window.LGLGentoo || "Only strange people use gentoo. Strange people are awesome though.");
      return;
    }
    if (window.LGLBrowsers && window.LGLBrowsers[name]) {
      var browser = window.LGLBrowsers[name];
      statusLink(win, browser.text, browser.url, browser.label);
      return;
    }
    if (name === "whoami") {
      status(win, "linuxgamerlife");
      return;
    }
    if (name === "cat") {
      if (!argument || argument.toLowerCase() === "manifesto.txt") {
        status(win, "One gamer's journey from Windows to Linux\nI spent decades gaming on Windows, then moved my main setup to Linux in 2025.");
      } else {
        status(win, "cat: " + argument + ": No such file or directory");
      }
      return;
    }
    if (name === "fastfetch") {
      if (win.key === "terminal" && win.logEl) {
        var fastfetchMount = document.createElement("div");
        fastfetchMount.className = "tty-terminal-ff";
        win.logEl.appendChild(fastfetchMount);
        if (window.LGLRenderFastfetch && window.LGLRenderFastfetch(fastfetchMount)) {
          terminalScroll(win);
          return;
        }
        terminalWrite(win, window.LGLFastfetch ? window.LGLFastfetch() : "fastfetch: not available");
        return;
      }
      if (window.LGLRenderFastfetch && window.LGLRenderFastfetch(win.statusEl)) {
        win.statusEl.hidden = false;
        return;
      }
      status(win, window.LGLFastfetch ? window.LGLFastfetch() : "fastfetch: not available");
      return;
    }

    if (name === "exit") {
      closeWindow(win);
      return;
    }
    if (name === "clear") {
      status(win, "");
      return;
    }
    if (name === "man" || name.indexOf("man ") === 0) {
      var topic = value.slice(3).trim();
      if (!topic) {
        status(win, "What manual page do you want?");
        statusGrid(win, window.LGLMan ? window.LGLMan.names() : []);
        return;
      }
      var page = window.LGLMan ? window.LGLMan.render(topic) : null;
      if (!page) {
        status(win, "No manual entry for " + topic);
        return;
      }
      status(win, page);
      return;
    }
    if (name === "help") {
      var items = CONTENT.concat([
        "tldr", "exit", "theme", "cd", "story", "contact", "statement", "mainmachine", "pc2", "pc3", "macmini", "legal",
        "help", "man", "ls", "lsblk", "lspci", "clear", "sudo", "rm", "mkdir", "pwd", "echo",
        "doas", "brave", "vivaldi", "helium", "zen", "firefox", "waterfox", "floorp",
        "solus", "opensuse", "debian", "arch", "void", "nix", "nixos",
        "playtron", "regata", "regataos", "bazzite", "pika", "pikaos", "garuda", "nobara", "steam", "steamos", "cachy", "cachyos", "gentoo", "ubuntu", "wayland", "x11",
        "whoami", "cat", "fastfetch", "vim", "nano", "shutdown", "reboot", "apt", "pacman", "dnf", "terminal", "punk"
      ]);
      statusGrid(win, items.filter(function (item, index, all) { return all.indexOf(item) === index; }).sort());
      return;
    }
    if (name === "ls") {
      if (/^(~\/)?themes\/?$/i.test(argument)) {
        status(win, Object.keys(window.LGLTheme.themes).join("  "));
        return;
      }
      status(win, "about/  journey/  principles/  videos/  projects/  toolkit/  aboutmysetup/  launchcommands/  setup/  community/  contact/  discounts/\ntldr.txt  ai.txt  disclaimer.txt  themes/");
      return;
    }
    if (name === "lsblk") {
      status(win, window.LGLLsblk ? window.LGLLsblk() : "lsblk: not available");
      return;
    }
    if (name === "lspci") {
      status(win, window.LGLLspci ? window.LGLLspci() : "lspci: not available");
      return;
    }
    if (name === "theme") {
      if (!argument) {
        status(win, "current: " + window.LGLTheme.current() + "\navailable: " + Object.keys(window.LGLTheme.themes).join("  ") + "\nusage: theme blue");
      } else if (argument.toLowerCase() === "reset") {
        window.LGLTheme.reset();
        status(win, "theme reset to " + window.LGLTheme.current());
      } else if (window.LGLTheme.apply(argument.toLowerCase())) {
        status(win, "theme set to " + argument.toLowerCase());
      } else {
        status(win, "unknown theme: " + argument);
      }
      return;
    }
    if (name === "cd" && /^(~\/)?themes\/?$/i.test(argument)) {
      status(win, "themes/\n" + Object.keys(window.LGLTheme.themes).join("  ") + "\nusage: theme <name>  ·  theme reset returns to monochrome");
      return;
    }
    if ((name === "cd" && /^(~\/)?merch\/?$/i.test(argument)) || name === "./merch") {
      window.LGLOpenMerch();
      statusLink(win, "opening the full shop", window.LGLMerch.url, window.LGLMerch.url);
      return;
    }
    if (window.LGLOpenLink && window.LGLOpenLink(name)) {
      status(win, "opening " + name + "...");
      return;
    }
    if (/^(cd|open|go)(\s|$)/i.test(value)) {
      if (window.LGLNavigate && window.LGLNavigate(value)) return;
      status(win, "cd: no such directory: " + argument);
      return;
    }
    var video = window.LGLVideo && window.LGLVideo(name);
    if (video && window.LGLAppendLink) {
      window.LGLAppendLink(video.title + " · video", video.url, video.label);
    }

    if (key in TEMPLATES) {
      open(key);
      return;
    }
    if (window.LGLNavigate && window.LGLNavigate(name)) return;
    status(win, 'command not found: "' + value + '". type help.');
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !activeWindow) return;
    if (document.querySelector(".tty-joke")) return;
    event.preventDefault();
    closeWindow(activeWindow);
  });

  window.addEventListener("resize", function () {
    Object.keys(windows).forEach(function (key) {
      var win = windows[key];
      var root = win.root;
      if (window.innerWidth <= 700) {
        root.style.width = (window.innerWidth - 16) + "px";
        root.style.height = (window.innerHeight - 16) + "px";
        root.style.left = "8px";
        root.style.top = "8px";
        return;
      }
      var width = Math.min(parseFloat(root.style.width) || root.offsetWidth, window.innerWidth - 24);
      var height = Math.min(parseFloat(root.style.height) || root.offsetHeight, window.innerHeight - 24);
      var left = Math.min(parseFloat(root.style.left) || 0, window.innerWidth - width - 8);
      var top = Math.min(parseFloat(root.style.top) || 0, window.innerHeight - height - 8);
      root.style.width = Math.max(380, width) + "px";
      root.style.height = Math.max(280, height) + "px";
      root.style.left = Math.max(0, left) + "px";
      root.style.top = Math.max(0, top) + "px";
    });
  });

  window.LGLPanels = {
    open: open,
    close: close,
    closeAll: closeAll,
    isOpen: isOpen,
    content: CONTENT,
    aliases: ALIASES
  };
})();
