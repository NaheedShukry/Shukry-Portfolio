const Projects = () => {
  const projectsData = [
    {
      title: 'Eastborn Product Catalogue & Management System',
      description: 'Developed a complete product catalogue and management system for an industrial machinery and tools company. Features a database-driven search, category filtering, and administrative management panel.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      github: 'https://github.com/NaheedShukry', // User's GitHub profile as placeholder
      live: '#', // Placeholder
    },
    {
      title: 'TrustLine Stationery Solutions',
      description: 'A modern, responsive storefront frontend built for stationary product displays. Developed as university coursework to demonstrate responsive web design principles and styling.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/NaheedShukry',
      live: null,
    },
    {
      title: 'Green Corner Plant Website',
      description: 'A responsive e-commerce style website designed for indoor plant enthusiasts. Features responsive landing page grid layouts, built as university coursework.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/NaheedShukry',
      live: null,
    },
  ];

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">My <span>Projects</span></h2>
        
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className="glass-card project-card">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              
              <div className="project-tech">
                {project.technologies.map((tech, tIndex) => (
                  <span key={tIndex} className="tech-tag">{tech}</span>
                ))}
              </div>
              
              <div className="project-links">
                {project.github && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-btn"
                  >
                    <svg className="icon-svg" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                    </svg>
                    GitHub Code
                  </a>
                )}
                
                {project.live !== undefined && (
                  project.live ? (
                    <a 
                      href={project.live} 
                      className="project-btn"
                      onClick={(e) => {
                        if (project.live === '#') {
                          e.preventDefault();
                          alert('Live demo website is a placeholder and will be available soon!');
                        }
                      }}
                    >
                      <svg className="icon-svg" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                        <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
                      </svg>
                      Live Demo
                    </a>
                  ) : (
                    <span className="project-btn disabled">
                      <svg className="icon-svg" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                        <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
                      </svg>
                      Static Code Only
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
