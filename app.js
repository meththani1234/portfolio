document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.nav-menu a');
  const mainContent = document.getElementById('main-content');

  const sections = {
    home: `
      <div class="intro-text">
        <h1>M.UTHPALA SILVA</h1>
        <p>I'm <span class="typing">a Web Developer</span></p>
      </div>
    `,
    about: `
      <section class="about-section">
        <div class="intro-text">
          <h2>About Me</h2>
          <p>Hello! I’m Meththani Uthpala Silva, a passionate Web Developer with experience in building user-friendly websites.</p>
          <p>I specialize in front-end technologies like HTML, CSS, JavaScript, and frameworks like React and Bootstrap.</p>
        </div>
      </section>
    `,
    resume: `
  <section class="resume-section">
    <h2>Resume</h2>
     <div class="intro-text">
    <div class="resume-container">
      <div class="resume-text">
        <div class="resume-block">
          <h3>Education</h3>
          <ul>
            <li><strong>BSc (Hons) in Computer Science (Top-up)</strong> - CINEC, 2024–2025</li>
            <li><strong>HND in Computing (Software Engineering)</strong> - CINEC, 2022–2024</li>
            <li><strong>Diploma in IT</strong> - CINEC, 2018</li>
            <li><strong>NVQ Level 4 - ICT Technician</strong> - VTA, 2023</li>
          </ul>
        </div>

       <div class="resume-block">
  <h3>Experience</h3>
  <ul>
    <li><strong>ICT Technician – Urban Development Authority</strong> – 2023–Internship<br>
      Assisted in maintaining IT infrastructure, troubleshooting hardware/software issues, Technical Support.
    
  </ul>
</div>


        <div class="resume-block">
          <h3>Skills</h3>
          <ul class="skills-list">
            <li>HTML, CSS, JavaScript</li>
            <li>React, Bootstrap, Tailwind</li>
            <li>Git & GitHub, VS Code</li>
            <li>Responsive Design</li>
           
          </ul>
        </div>

        

    
  </section>
`,
    portfolio: `
   <center><section class="portfolio-section">
  <div class="intro-text">
    <h2>Portfolio</h2>
    <p><h3>Here are some of my recent projects.</p></h3>
    <div class="grid-container">
      <div class="card">
       
        <h3>Project One</h3>
        <p>Created a responsive Sri Lanka travel website with a JavaScript chatbot offering destination tips. </p>
        <a href="https://meththani1234.github.io/Smart_Travel/" target="_blank">View Project</a>
      </div>
      <div class="card">
        <h3>Project Two</h3>
        <p>JavaScript weather app using OpenWeather API with city search and forecast.</p>
        <a href="#" target="_blank">in progress</a>
      </div>
      <div class="card">
        <h3>Project Three</h3>
        <p>Simple blog CMS system with HTML/CSS and local storage.</p>
        <a href="#" target="_blank">in progress</a>
      </div>
    </div>
  </section></center>
`,

    services: `
  <section class="services-section">
    <div class="intro-text" style="text-align: center;">
      <h2>Services</h2>
      <h3>What I Can Do For You</h3>
    </div>

    <div class="services-row">
      <div class="service-card">
        <h3>Web Design</h3>
        <p>Creating modern, responsive websites using clean layouts and design tools.</p>
      </div>
      <div class="service-card">
        <h3>Front-End Development</h3>
        <p>Building interactive interfaces using JavaScript, React, and Bootstrap.</p>
      </div>
      <div class="service-card">
        <h3>Website Maintenance</h3>
        <p>Keeping your site fast, secure, and up-to-date with regular improvements.</p>
      </div>
    </div>
  </section>
`,

    
    contact: `
  <section>
   <div class="intro-text">
    <h2>Contact</h2>
    <p>Get in touch with me through email </p>
    <a href="mailto:meththanis@gmail.com">
      <img src="images/email.png" alt="Email Me" style="width:50px; height:auto;">
    </a>

     
    <p>Get in touch with me through  LinkedIn.</p>
    <a href="https://www.linkedin.com/in/meththani-silva-177a3933b/">
      <img src="images/in.png" alt="Email Me" style="width:50px; height:auto;">
    </a>

</section>
    `
  };

  // Load home by default
  mainContent.innerHTML = sections['home'];

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const section = this.getAttribute('data-section');

      // Set active link
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');

      // Update content
      mainContent.innerHTML = sections[section] || "<p>Section not found</p>";
    });
  });
});
