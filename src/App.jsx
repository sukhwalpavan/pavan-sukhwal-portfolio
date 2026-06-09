import "./App.css";

function App() {
  const projects = [
    {
      title: "Healthcare Support App",
      description:
        "A responsive healthcare support web application designed to help users access healthcare-related information with a clean and simple interface.",
      tech: ["React", "JavaScript", "CSS", "Vercel"],
      live: "https://healthcare-support-7l5mpfsn4-pavans-projects-cd477578.vercel.app",
      github: "https://github.com/sukhwalpavan",
    },
    {
      title: "Salesforce Validation Rule Switch",
      description:
        "A full stack application for managing Salesforce validation rules using OAuth login, backend API integration, and a React frontend.",
      tech: ["Spring Boot", "React", "Salesforce API", "REST API"],
      live: "https://salesforce-validation-switch-six.vercel.app",
      github: "https://github.com/sukhwalpavan/salesforce-validation-switch",
    },
    {
      title: "React Qualifier Task",
      description:
        "A React-based frontend assignment created from a given design with responsive layout, clean UI, and component-based structure.",
      tech: ["React", "CSS", "JavaScript", "GitHub"],
      live: "#",
      github: "https://github.com/sukhwalpavan/react-qualifier-task",
    },
    {
      title: "Online Education System",
      description:
        "A web-based education system project for displaying course information, student-related details, and user-friendly navigation.",
      tech: ["HTML", "CSS", "JavaScript"],
      live: "#",
      github: "https://github.com/sukhwalpavan",
    },
  ];

  return (
    <div className="app">
      <header className="hero" id="home">
        <nav className="navbar">
          <h2 className="logo">
            Pavan<span>.</span>
          </h2>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-container">
          <div className="hero-left">
            <p className="small-title">Java Full Stack Developer</p>

            <h1>
              Hi, I&apos;m <span>Pavan Sukhwal</span>
            </h1>

            <p className="hero-description">
              BCA graduate and Java Full Stack Developer skilled in Java, Spring
              Boot, React, JavaScript, SQL, REST APIs, Git, and GitHub. I build
              responsive, clean, and user-friendly web applications.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary-btn">
                View Projects
              </a>

              <a
                href="https://drive.google.com/file/d/1gZbsDtgTvi0ObuaZ7pAfdQY8W9Gw7ms-/view?usp=sharing"
                className="btn outline-btn"
                target="_blank"
                rel="noreferrer"
              >
                View Resume
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/sukhwalpavan"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/pavan-sukhwal-b772a8383"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>

              <a href="mailto:pavansukhwal6@gmail.com">Email</a>
            </div>
          </div>

          <div className="hero-right">
            <div className="profile-card">
              <div className="profile-circle">PS</div>
              <h3>Pavan Sukhwal</h3>
              <p>Java Full Stack Developer</p>

              <div className="profile-info">
                <span>Bangalore, India</span>
                <span>Immediate Joiner</span>
                <span>Open to Work</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section about" id="about">
        <div className="section-title">
          <p>About Me</p>
          <h2>Who I Am</h2>
        </div>

        <div className="about-content">
          <p>
            I am a passionate Java Full Stack Developer from Udaipur, Rajasthan,
            currently based in Bangalore. I completed my BCA from Mohanlal
            Sukhadia University and completed Java Full Stack Development
            training from JSpiders Bangalore.
          </p>

          <p>
            I have hands-on knowledge of Java, Spring Boot, Hibernate, SQL, REST
            API, HTML, CSS, JavaScript, React, Git, and GitHub. I am looking for
            an opportunity as a Java Developer or Full Stack Developer where I
            can learn, contribute, and grow with real-world projects.
          </p>

          <div className="about-grid">
            <div>
              <h4>Education</h4>
              <p>BCA - Mohanlal Sukhadia University</p>
            </div>

            <div>
              <h4>Training</h4>
              <p>Java Full Stack Development - JSpiders Bangalore</p>
            </div>

            <div>
              <h4>Location</h4>
              <p>Bangalore, India</p>
            </div>

            <div>
              <h4>Role</h4>
              <p>Java Developer / Full Stack Developer</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-title">
          <p>Technical Skills</p>
          <h2>My Skills</h2>
        </div>

        <div className="skills-grid">
          <div className="skill-box">
            <h3>Backend</h3>
            <div className="skill-tags">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Spring MVC</span>
              <span>Hibernate</span>
              <span>REST API</span>
              <span>JDBC</span>
            </div>
          </div>

          <div className="skill-box">
            <h3>Frontend</h3>
            <div className="skill-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React JS</span>
              <span>Responsive Design</span>
            </div>
          </div>

          <div className="skill-box">
            <h3>Database & Tools</h3>
            <div className="skill-tags">
              <span>SQL</span>
              <span>MySQL</span>
              <span>Git</span>
              <span>GitHub</span>
              <span>Postman</span>
              <span>Vercel</span>
            </div>
          </div>

          <div className="skill-box">
            <h3>Core Concepts</h3>
            <div className="skill-tags">
              <span>OOPs</span>
              <span>Collections</span>
              <span>Exception Handling</span>
              <span>Multithreading</span>
              <span>DBMS</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-title">
          <p>Portfolio</p>
          <h2>Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live Demo
                </a>

                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section experience-section">
        <div className="section-title">
          <p>Learning & Experience</p>
          <h2>Training / Internship</h2>
        </div>

        <div className="timeline">
          <div className="timeline-card">
            <h3>Java Full Stack Development Training</h3>
            <p className="company">JSpiders, Bangalore</p>
            <p>
              Learned Core Java, OOPs, Collections, JDBC, Spring Boot,
              Hibernate, SQL, HTML, CSS, JavaScript, React basics, Git, and
              GitHub.
            </p>
          </div>

          <div className="timeline-card">
            <h3>Frontend Developer Intern</h3>
            <p className="company">MATE, Udaipur</p>
            <p>
              Worked on responsive web pages using HTML, CSS, and JavaScript.
              Improved UI design, page structure, and user experience.
            </p>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-title">
          <p>Contact</p>
          <h2>Get In Touch</h2>
        </div>

        <div className="contact-card">
          <p>
            I am actively looking for Java Developer, Java Full Stack Developer,
            Backend Developer, and Software Developer fresher opportunities.
          </p>

          <div className="contact-info">
            <a href="mailto:pavansukhwal6@gmail.com">
              pavansukhwal6@gmail.com
            </a>

            <a
              href="https://github.com/sukhwalpavan"
              target="_blank"
              rel="noreferrer"
            >
              github.com/sukhwalpavan
            </a>

            <a
              href="https://www.linkedin.com/in/pavan-sukhwal-b772a8383"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>

            <a
              href="https://drive.google.com/file/d/1gZbsDtgTvi0ObuaZ7pAfdQY8W9Gw7ms-/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
            >
              View Resume
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Pavan Sukhwal. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;