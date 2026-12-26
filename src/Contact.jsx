import "./cssFiles/Contact.css";
import { useState } from "react";

const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const contactDetails = [
        {
            id: 1,
            icon: "📧",
            title: "Email",
            value: "poojaperuvaalla@gmail.com",
            link: "mailto:poojaperuvaalla@gmail.com"
        },
        {
            id: 2,
            icon: "💼",
            title: "LinkedIn",
            value: "Connect with me",
            link: "https://www.linkedin.com/in/peruvaalla-pooja-40a5a137b/"
        },
        {
            id: 3,
            icon: "💻",
            title: "GitHub",
            value: "View my repositories",
            link: "https://github.com/PoojaPeruvaalla"
        }
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const recipient = "your-email@gmail.com";

        const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(
            formData.subject
        )}&body=${encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )}`;

        window.location.href = mailtoLink;
    };

    return (

        <section id="contact">

            <div className="contact-container">

                {/* Heading */}

                <div className="contact-heading">

                    <span>GET IN TOUCH</span>

                    <h1>Contact Me</h1>

                    <p>
                        Have an opportunity or want to discuss something?
                        Feel free to reach out. I'd love to hear from you!
                    </p>

                </div>


                {/* Contact Content */}

                <div className="contact-content">


                    {/* Left Side */}

                    <div className="contact-left">

                        <h2>Let's Connect</h2>

                        <p className="contact-intro">
                            I'm currently looking for opportunities in
                            Full Stack Development and Software Testing.
                            Let's connect and explore opportunities together.
                        </p>


                        {/* Contact Cards */}

                        <div className="contact-details">

                            {contactDetails.map((item) => (

                                <a
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-card"
                                    key={item.id}
                                >

                                    <div className="contact-icon">
                                        {item.icon}
                                    </div>

                                    <div className="contact-info">

                                        <h3>{item.title}</h3>

                                        <p>{item.value}</p>

                                    </div>

                                    <span className="contact-arrow">
                                        ↗
                                    </span>

                                </a>

                            ))}

                        </div>

                    </div>


                    {/* Right Side - Form */}

                    <div className="contact-right">

                        <h2>Send Me a Message</h2>

                        <form onSubmit={handleSubmit}>

                            <div className="form-group">

                                <label>Your Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>Your Email</label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>Subject</label>

                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="Enter subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>Your Message</label>

                                <textarea
                                    name="message"
                                    placeholder="Write your message..."
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <button type="submit" className="send-btn">

                                Send Message <span>➤</span>

                            </button>

                        </form>

                    </div>

                </div>


                {/* Footer */}

                <div className="contact-footer">

                    <p>
                        © 2026 Pooja. All Rights Reserved.
                    </p>

                    <p>
                        Designed & Developed with ❤️ by Pooja
                    </p>

                </div>

            </div>

        </section>

    );
};

export default Contact;