


const Education = () => {
    let eduArr=[
        {
            image:"src/assets/graduation-cap-svgrepo-com (1).svg",
            education:"B.Tech - Computer Science and Engineering ",
            institute:"Scient Institute of Technology,JNTUH",
            year:"(2021 - 2025)"
        },
        {
            image:"src/assets/graduate-certificate-svgrepo-com.svg",
            education:"Intermediate",
            institute:"Government Junior College",
            year:"(2019 - 2021)"
        },
        {
            image:"src/assets/cup-svgrepo-com.svg",
            education:"SSC(10th)",
            institute:"Vignan Integrated High School",
            year:"(2019)"
        }
    ]
    const certifications = [
        {
            id: 1,
            title: "Full Stack Java Development",
            organization: "NASSCOM FutureSkills Prime"
        },
        {
            id: 2,
            title: "Full Stack Java Development",
            organization: "Oliveboard Foundation"
        }
    ];


  return (
     <section id="eduSection">

            <div className="education-container">

                {/* Heading */}

                <div className="education-heading">
                    <span>MY JOURNEY</span>
                    <h1>Education & Certifications</h1>
                    <p>
                        My academic background and professional
                        certifications that shaped my technical journey.
                    </p>
                </div>

                {/* Education */}

                <div className="education-content">

                    <div className="education-left">

                        <h2 className="edu-subheading">
                            <span>🎓</span> Education
                        </h2>

                        <div className="education-timeline">

                            {eduArr.map((item) => (

                                <article className="education-card" key={item.id}>

                                    <div className="education-icon">
                                        <img
                                            src={item.image}
                                            alt="Education icon"
                                        />
                                    </div>

                                    <div className="education-info">

                                        <span className="education-year">
                                            {item.year}
                                        </span>

                                        <h3>{item.education}</h3>

                                        <p>{item.institute}</p>

                                    </div>

                                </article>

                            ))}

                        </div>

                    </div>

                    {/* Certifications */}

                    <div className="certification-right">

                        <h2 className="edu-subheading">
                            <span>🏆</span> Certifications
                        </h2>

                        <div className="certification-list">

                            {certifications.map((item) => (

                                <article
                                    className="certification-card"
                                    key={item.id}
                                >

                                    <div className="certificate-icon">
                                        🏅
                                    </div>

                                    <div>
                                        <h3>{item.title}</h3>
                                        <p>{item.organization}</p>
                                    </div>

                                </article>

                            ))}

                        </div>

                    </div>

                </div>

            </div>

        </section>
  )
}

export default Education