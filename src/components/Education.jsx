const Education = () => {
  const educationTimeline = [
    {
      degree: 'BSc (Hons) Computer Science',
      institution: 'University of Bedfordshire',
      details: 'Studying through SLIIT City Uni',
      date: 'June 2024 – Expected June 2027',
      bullets: [
        'Focus on core computer science fundamentals, data structures, and algorithms.',
        'Developing practical web development projects using JavaScript, PHP, and databases.',
      ],
    },
    {
      degree: 'G.C.E. Advanced Level',
      institution: 'Physical Science Stream',
      details: 'Zahira College | Sammanthurai Muslim Madhya Maha Vidyalaya',
      date: 'Completed',
      bullets: [
        'Subjects studied: Combined Mathematics, Physics, and Information & Communication Technology (ICT).',
      ],
    },
  ];

  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title">My <span>Education</span></h2>
        
        <div className="timeline">
          {educationTimeline.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="glass-card timeline-card">
                <div className="timeline-header">
                  <div className="timeline-title">
                    <h3>{item.degree}</h3>
                    <div className="timeline-institution">{item.institution}</div>
                  </div>
                  <span className="timeline-date">{item.date}</span>
                </div>
                <div className="timeline-content">
                  <p style={{ fontWeight: '600', marginBottom: '8px', color: 'var(--text-primary)' }}>
                    {item.details}
                  </p>
                  <ul className="timeline-details">
                    {item.bullets.map((bullet, bIndex) => (
                      <li key={bIndex}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
