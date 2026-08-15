const About = () => {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">About <span>Me</span></h2>
        
        <div className="about-grid">
          <div className="about-text">
            <p className="about-p">
              I am a Computer Science undergraduate studying through SLIIT City Uni under the University of Bedfordshire. I am interested in full-stack web development and enjoy building practical software solutions using modern technologies.
            </p>
            <p className="about-p" style={{ fontSize: '0.95rem', opacity: 0.85 }}>
              My focus is on designing clean frontend user interfaces combined with structured database schemas and robust server architectures. I enjoy solving algorithmic challenges and making web systems that are responsive, accessible, and fast.
            </p>
          </div>

          <div className="about-card-info">
            <h3>Academic Info & Availability</h3>
            <div className="about-details">
              <div className="about-item">
                <span className="about-label">Degree</span>
                <span className="about-value">BSc (Hons) Computer Science</span>
              </div>
              <div className="about-item">
                <span className="about-label">University</span>
                <span className="about-value">University of Bedfordshire</span>
              </div>
              <div className="about-item">
                <span className="about-label">Study Centre</span>
                <span className="about-value">SLIIT City Uni</span>
              </div>
              <div className="about-item">
                <span className="about-label">Location</span>
                <span className="about-value">Colombo, Sri Lanka</span>
              </div>
              <div className="about-item" style={{ marginTop: '8px' }}>
                <span className="about-label">Availability</span>
                <span className="about-value">
                  <span className="availability-tag">
                    <span className="availability-dot"></span>
                    Open to Internships
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
