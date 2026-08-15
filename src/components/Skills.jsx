const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['JavaScript', 'Java', 'PHP', 'SQL'],
    },
    {
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'PHP'],
    },
    {
      title: 'Databases & Cloud',
      skills: ['MySQL', 'MongoDB', 'Supabase'],
    },
    {
      title: 'Tools & CMS',
      skills: ['Git', 'GitHub', 'VS Code', 'XAMPP', 'WordPress', 'Elementor'],
    },
  ];

  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">My <span>Skills</span></h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-card skill-card">
              <h3 className="skill-header">
                <svg className="icon-svg" viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
                  <path d="M12 2L2 22h20L12 2zm0 3.99L19.53 19H4.47L12 5.99zM13 16h-2v2h2v-2zm0-6h-2v4h2v-4z" />
                </svg>
                {category.title}
              </h3>
              <ul className="skill-list">
                {category.skills.map((skill, sIndex) => (
                  <li key={sIndex} className="skill-item">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
