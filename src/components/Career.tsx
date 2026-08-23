import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Programming Tactics Intern</h4>
                <h5>Vidisha, India</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Completed a 2-week internship focused on C and Java programming fundamentals, logic design, debugging, and building practical programming exercises and mini projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer</h4>
                <h5>Fluxus 2025, IIT Indore</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Collaborated in a team at the DevCraft coding hackathon to build and deliver a fully functional, cross-device responsive ride-sharing frontend under strict time limits.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech - Computer Science & Eng.</h4>
                <h5>Samrat Ashok Technology Institute</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              Specializing in Blockchain Technology. Head of GDGoC, Google Student Ambassador, Head of Flux Technical Club, and Head of the Training & Placement Cell (CGPA: 7.2).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
