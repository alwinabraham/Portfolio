import { useState } from 'react'
import './Portfolio.css'

function Portfolio() {
  const [activeTab, setActiveTab] = useState('about')

  const tabs = [
    { id: 'about', label: 'About Me', icon: '👤' },
    { id: 'projects', label: 'Projects', icon: '💼' },
    { id: 'skills', label: 'Skills', icon: '🛠️' },
    { id: 'contact', label: 'Contact', icon: '📞' }
  ]

  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Full-stack web application with React, Node.js, and MongoDB',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      status: 'Completed'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates',
      tech: ['React', 'Socket.io', 'PostgreSQL', 'Redis'],
      status: 'In Progress'
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather information with interactive charts',
      tech: ['React', 'Chart.js', 'Weather API', 'CSS3'],
      status: 'Completed'
    }
  ]

  const skills = [
    { category: 'Frontend', items: ['React', 'Vue.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
    { category: 'Backend', items: ['Node.js', 'Python', 'Express', 'Django', 'REST APIs', 'GraphQL'] },
    { category: 'Database', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'] },
    { category: 'Tools', items: ['Git', 'Docker', 'AWS', 'Webpack', 'Vite'] }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <div className="portfolio-content">
            <h2>Welcome to My Portfolio!</h2>
            <div className="about-section">
              <div className="profile-info">
                <div className="profile-image">👨‍💻</div>
                <div className="profile-details">
                  <h3>John Developer</h3>
                  <p>Full Stack Web Developer</p>
                  <p>Passionate about creating amazing digital experiences</p>
                </div>
              </div>
              <div className="bio">
                <h4>About Me</h4>
                <p>
                  I'm a passionate full-stack developer with 5+ years of experience building 
                  web applications. I love working with modern technologies and creating 
                  user-friendly interfaces that make a difference.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new technologies, 
                  contributing to open source projects, or sharing knowledge with the 
                  developer community.
                </p>
              </div>
            </div>
          </div>
        )
      
      case 'projects':
        return (
          <div className="portfolio-content">
            <h2>My Projects</h2>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <div key={index} className="project-card">
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <span className={`project-status ${project.status.toLowerCase().replace(' ', '-')}`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      
      case 'skills':
        return (
          <div className="portfolio-content">
            <h2>Skills & Technologies</h2>
            <div className="skills-grid">
              {skills.map((skillGroup, index) => (
                <div key={index} className="skill-category">
                  <h3>{skillGroup.category}</h3>
                  <div className="skill-items">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <div key={skillIndex} className="skill-item">
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      
      case 'contact':
        return (
          <div className="portfolio-content">
            <h2>Get In Touch</h2>
            <div className="contact-info">
              <div className="contact-method">
                <strong>📧 Email:</strong> john.developer@example.com
              </div>
              <div className="contact-method">
                <strong>📱 Phone:</strong> +1 (555) 123-4567
              </div>
              <div className="contact-method">
                <strong>🌐 LinkedIn:</strong> linkedin.com/in/johndeveloper
              </div>
              <div className="contact-method">
                <strong>🐙 GitHub:</strong> github.com/johndeveloper
              </div>
              <div className="contact-method">
                <strong>📍 Location:</strong> San Francisco, CA
              </div>
            </div>
            <div className="contact-message">
              <h4>Let's Work Together!</h4>
              <p>
                I'm always interested in new opportunities and exciting projects. 
                Feel free to reach out if you'd like to collaborate or just say hello!
              </p>
            </div>
          </div>
        )
      
      default:
        return <div>Content not found</div>
    }
  }

  return (
    <div className="portfolio">
      <div className="portfolio-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
      
      {renderContent()}
    </div>
  )
}

export default Portfolio
