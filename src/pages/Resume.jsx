import profileImg from '../assets/saatwik.jpg'

function Resume() {
  return (
    <div className="container">
      <div className="resume-wrapper">
        {/* Left Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-content">
            <div className="profile-section">
              <img src={profileImg} alt="Saatwik Satpathy" className="profile-img" />
              <h1>SAATWIK SATPATHY</h1>
              <p className="profile-title">Computer Science Student</p>
            </div>

            {/* Contact Info */}
            <section className="sidebar-section">
              <h2>Contact</h2>
              <div className="contact-item">
                <span className="contact-label">Address:</span>
                <span className="contact-value">A-57 Anugraha Layout, Hoodi, Kodigehlli near Alfa Garden, Bangalore - 560037</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Email:</span>
                <a href="mailto:sasat23cs@cmrit.ac.in" className="contact-value">sasat23cs@cmrit.ac.in</a>
              </div>
              <div className="contact-item">
                <span className="contact-label">Mobile:</span>
                <span className="contact-value">+91 9899441466</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">LinkedIn:</span>
                <a href="https://linkedin.com/in/saatwik-satpathy" target="_blank" rel="noopener noreferrer" className="contact-value">linkedin.com/in/saatwik-satpathy</a>
              </div>
              <div className="contact-item">
                <span className="contact-label">GitHub:</span>
                <a href="https://github.com/sasat23cs-lgtm" target="_blank" rel="noopener noreferrer" className="contact-value">github.com/sasat23cs-lgtm</a>
              </div>
              <div className="contact-item">
                <span className="contact-label">LeetCode:</span>
                <a href="https://leetcode.com/u/saatwiksatpathy2006/" target="_blank" rel="noopener noreferrer" className="contact-value">leetcode.com/u/saatwiksatpathy2006</a>
              </div>
            </section>

            {/* Technical Skills */}
            <section className="sidebar-section">
              <h2>Technical Skills</h2>
              <div className="skills-group">
                <h3>Programming Languages</h3>
                <p>C, C++, Java, Python</p>
              </div>
              <div className="skills-group">
                <h3>Web Technologies</h3>
                <p>HTML, CSS, JavaScript, React Native (basic)</p>
              </div>
              <div className="skills-group">
                <h3>Databases</h3>
                <p>MySQL, MongoDB (basic)</p>
              </div>
              <div className="skills-group">
                <h3>Data Structures & Algorithms</h3>
                <p>Arrays, Linked Lists, Trees, Sorting, Searching</p>
              </div>
              <div className="skills-group">
                <h3>Software Tools</h3>
                <p>Git/GitHub</p>
              </div>
              <div className="skills-group">
                <h3>Other Skills</h3>
                <p>Problem Solving, OOP, Basics of DBMS</p>
              </div>
            </section>

            {/* Personal Details */}
            <section className="sidebar-section">
              <h2>Personal Details</h2>
              <div className="personal-item">
                <span className="personal-label">Date of Birth:</span>
                <span className="personal-value">17-03-2006</span>
              </div>
              <div className="personal-item">
                <span className="personal-label">Gender:</span>
                <span className="personal-value">Male</span>
              </div>
              <div className="personal-item">
                <span className="personal-label">Nationality:</span>
                <span className="personal-value">Indian</span>
              </div>
              <div className="personal-item">
                <span className="personal-label">Languages:</span>
                <span className="personal-value">English, Hindi, Odia</span>
              </div>
              <div className="personal-item">
                <span className="personal-label">Hobbies:</span>
                <span className="personal-value">Video Games, Cricket, Badminton</span>
              </div>
            </section>
          </div>
        </aside>

        {/* Main Content */}
        <main className="resume-content">
        {/* Career Objective */}
        <section className="resume-section">
          <h2>Career Objective</h2>
          <p className="career-objective">
            Motivated and enthusiastic Computer Science student seeking opportunities to apply technical, analytical, and creative skills through real-world projects. I aim to work on challenging problems that enhance my learning and prepare me for impactful roles in software development.
          </p>
        </section>

        {/* Education */}
        <section className="resume-section">
          <h2>Education Qualification</h2>
          <div className="education-item">
            <div className="item-header">
              <h3>Bachelor of Engineering (B.E) in Computer Science & Engineering</h3>
            </div>
            <div className="item-subheader">
              <p><em>CMR Institute of Technology, Bangalore</em></p>
              <span className="date">2022 - Present | Expected Graduation: 2027</span>
            </div>
            <p className="cgpa"><strong>CGPA:</strong> 8.01</p>
          </div>

          <div className="education-item">
            <div className="item-header">
              <h3>Senior Secondary (Class XII)</h3>
            </div>
            <div className="item-subheader">
              <p><em>Kendriya Vidyalaya No. 5, Bhubaneswar (CBSE)</em></p>
              <span className="date">Year: 2022</span>
            </div>
            <p className="cgpa"><strong>Percentage:</strong> 78%</p>
          </div>

          <div className="education-item">
            <div className="item-header">
              <h3>Secondary (Class X)</h3>
            </div>
            <div className="item-subheader">
              <p><em>Kendriya Vidyalaya No. 5, Bhubaneswar (CBSE)</em></p>
              <span className="date">Year: 2020</span>
            </div>
            <p className="cgpa"><strong>Percentage:</strong> 95%</p>
          </div>
        </section>

        {/* Projects */}
        <section className="resume-section">
          <h2>Projects</h2>
          
          <div className="project-item">
            <h3>Portfolio Website</h3>
            <p className="project-tech"><strong>Technologies:</strong> HTML, CSS, JavaScript</p>
            <ul>
              <li>Designed and developed a personal portfolio website to showcase skills and projects.</li>
              <li>Deployed on GitHub Pages for public access.</li>
            </ul>
          </div>

          <div className="project-item">
            <h3>Smart India Hackathon (SIH) 2024 - End-to-End Tracking System for Dual-Use Chemicals</h3>
            <p className="project-tech"><strong>Technologies:</strong> HTML, CSS3, Javascript, Node.js, Ethereum, SQLite, Sensors, Python, Grafana</p>
            <ul>
              <li>Developed a Solution for end-to-end tracking of dual use chemicals used in both legitimate industries and illicit drug production from point of manufacture to point of end use/export under SIH 2024.</li>
              <li>Worked in a team to design and implement an efficient prototype.</li>
            </ul>
          </div>

          <div className="project-item">
            <h3>Smart Shoe for Visually Impaired People</h3>
            <p className="project-tech"><strong>Technologies:</strong> Arduino, Ultrasonic Sensors, Vibration Motor, Embedded C, IoT (optional)</p>
            <ul>
              <li>Designed and developed a prototype shoe to assist visually impaired individuals in obstacle detection.</li>
              <li>Integrated ultrasonic sensors to measure distance and alert users through vibration feedback.</li>
              <li>Enabled real-time navigation assistance, improving mobility and safety.</li>
            </ul>
          </div>

          <div className="project-item">
            <h3>Football Management System</h3>
            <p className="project-tech"><strong>Technologies:</strong> MySQL, PHP / Python (Flask/Django), HTML, CSS, JavaScript</p>
            <ul>
              <li>Designed and implemented a database-driven application to manage football teams, players, matches, and tournament records.</li>
              <li>Built modules for player registration, team creation, match scheduling, and score tracking.</li>
              <li>Integrated SQL queries to perform CRUD operations for managing football data efficiently.</li>
            </ul>
          </div>
        </section>

        {/* Achievements */}
        <section className="resume-section">
          <h2>Achievements</h2>
          <ul className="achievements-list">
            <li>Selected and participated in Smart India Hackathon 2024 Finale, developed a solution for end-to-end tracking of dual-use chemicals.</li>
            <li>Built innovative prototype "Smart Shoe for Visually Impaired People" as part of academic project showcase.</li>
            <li>Awarded "Best Project Award" in 2nd Semester for innovative project work.</li>
          </ul>
        </section>

        {/* Extra Curricular */}
        <section className="resume-section">
          <h2>Extra Curricular</h2>
          <ul className="achievements-list">
            <li>Premium member of ARC Club for ABC India</li>
            <li>Represented in National-level Cricket Tournament as part of the club sporting</li>
            <li>Awarded Best Club for Cricket recognition for outstanding performance and contribution to the sport.</li>
            <li>Secured First Prize in Badminton Tournament (TLAOS) showcasing excellence in sports.</li>
            <li>Served as Editorial Head of DSC (Developer Student Club), managing content creation, event write-ups, and technical blogs.</li>
          </ul>
        </section>

        </main>
      </div>
    </div>
  )
}

export default Resume

