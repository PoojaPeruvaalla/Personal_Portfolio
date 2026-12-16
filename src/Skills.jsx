const Skills = () => {
  const skillArray = [
    {
      id: 1,
      category: "Programming Languages",
      skills: ["Java", "JavaScript", "Python"]
    },
    {
      id: 2,
      category: "Frontend Development",
      skills: ["HTML5", "CSS3", "React", "Bootstrap", "Tailwind CSS"]
    },
    {
      id: 3,
      category: "Backend Development",
      skills: ["JDBC", "Servlets", "Spring Boot","Hibernate"]
    },
    {
      id: 4,
      category: "Testing",
      skills: ["Manual Testing", "Selenium Webdriver", "TestNG","Automation Testing"]
    },
    {
      id: 5,
      category: "Database",
      skills: ["MySQL", "Oracle SQL"]
    },
    {
      id: 6,
      category: "Tools",
      skills: ["Git", "GitHub", "Postman", "Eclipse"]
    }
  ];

  return (
    <section id="skill">
      <h1>My Skills</h1>

      <div className="skill-container">

        {skillArray.map((item) => (
          <article className="skill-card" key={item.id}>

            <h2>{item.category}</h2>

            <div className="skill-list">
              {item.skills.map((tech) => (
                <span className="skill-item" key={tech}>
                  {tech}
                </span>
              ))}
            </div>

          </article>
        ))}

      </div>
    </section>
  );
};

export default Skills;