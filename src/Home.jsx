import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { Link } from 'react-router';
import resume from '../src/assets/PoojaResume (5).pdf'

const Home = () => {




  return (
    <section id="home">
      <aside id="info">












        <h3>Hello, I'm</h3>

        <h1>Peruvaalla Pooja</h1>

        <h2>
          Full Stack Java <span>Developer</span> and
          Software <span>Tester</span>
        </h2>

        <p>
          Code with purpose, test with precision,
          and build with passion.
        </p>

        <article id="buttons">
          <Link to='/project'>View Projects</Link>

          <a href={resume} download>
            Download Resume ↓
          </a>
        </article>

        <article id="social-links">

          <a
            href="https://www.linkedin.com/in/peruvaalla-pooja/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>

          <a
            href="https://github.com/PoojaPeruvaalla"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>

          <a
            href="mailto:YOUR_EMAIL@gmail.com"
            aria-label="Email"
          >
            <EmailIcon />
          </a>

        </article>

      </aside>
    </section>
  );
};

export default Home;