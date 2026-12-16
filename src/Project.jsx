// import "./Project.css";

const Project = () => {
  const projectArr = [
    {
      id: 1,
      title: "Gift Bazaar",
      description:
        "A React-based e-commerce application for exploring and purchasing gifts.",
      technologies: ["React", "JavaScript", "HTML", "CSS", "Bootstrap"],
      github: "https://github.com/PoojaPeruvaalla/GiftBazaar",
      live: "https://giftbaazarr.netlify.app/",
      category: "Full Stack Development",
    },
    {
      id: 2,
      title: "Personal Portfolio",
      description:
        "A responsive portfolio showcasing my skills, projects and education.",
      technologies: ["React", "JavaScript", "CSS", "Tailwind CSS"],
      github: "https://github.com/PoojaPeruvaalla/Personal_Portfolio",
      live: "https://poojaperuvaalla.netlify.app/",
      category: "Frontend Development",
    },
    {
      id: 3,
      title: "Stock Market Prediction",
      description:
        "A hybrid stock-price prediction model combining LSTM time-series forecasting with sentiment analysis.",
      technologies: [
        "Python",
        "LSTM",
        "Sentiment Analysis",
        "Sparrow Search Algorithm",
      ],
      github:
        "https://github.com/PoojaPeruvaalla/stock-market-prediction-ml",
      live: "",
      category: "Machine Learning",
    },
    {
      id: 4,
      title: "Image Caption Generator",
      description:
        "An image captioning system using a CNN-LSTM encoder-decoder architecture, with VGG16 for visual feature extraction.",
      technologies: ["Python", "CNN-LSTM", "VGG16", "Flickr8k Dataset"],
      github:
        "https://github.com/PoojaPeruvaalla/stock-market-prediction-ml",
      live: "",
      category: "Machine Learning",
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="section-subtitle">MY WORK</span>
          <h2>My Projects</h2>
          <p>
            Explore some of the projects I've built using different
            technologies and problem-solving approaches.
          </p>
        </div>

        <div className="projects-grid">
          {projectArr.map((item) => (
            <article className="project-card" key={item.id}>

              <div className="project-top">
                <span className="project-number">
                  0{item.id}
                </span>

                <span className="project-category">
                  {item.category}
                </span>
              </div>

              <h3>{item.title}</h3>

              <p className="project-description">
                {item.description}
              </p>

              <div className="project-technologies">
                {item.technologies.map((tech, index) => (
                  <span key={index} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-buttons">

                <a
                  href={item.github}
                  target="_blank"
                  className="project-btn github-btn"
                >
                  GitHub ↗
                </a>

                {item.live && (
                  <a
                    href={item.live}
                    target="_blank"
                    className="project-btn live-btn"
                  >
                    Live Demo ↗
                  </a>
                )}

              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Project;