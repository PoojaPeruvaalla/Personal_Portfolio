import BasicSwitches from "./BasicSwitches"
import { Link } from 'react-router';

const Navbar = () => {
  return (
    <>
       <section>
         <nav>
            <aside>
                <h1>⚒Peruvaalla Pooja</h1>
            </aside>
            <ol>
                <Link to='/'><li>Home</li></Link>
                <Link to='/about'><li>About</li></Link>
               <Link to='/skill'><li>Skills</li></Link>
                <Link to='/project'><li>Projects</li></Link>
                <Link to='/education'><li>Education</li></Link>
                <Link to='/contact'><li>Contact</li></Link>
            </ol>
            <aside>
                <button><BasicSwitches/></button>
            </aside>
        </nav>
       </section>
    </>
  )
}

export default Navbar