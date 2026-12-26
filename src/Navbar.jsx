import { useState } from "react";
import BasicSwitches from "./BasicSwitches"
import { Link } from 'react-router';
import DehazeIcon from '@mui/icons-material/Dehaze';
import CloseIcon from '@mui/icons-material/Close';

const Navbar = () => {
  let [display,setDisplay]=useState(false)

 
 const closeMenu = () => setDisplay(false);


  return (
    <>
       <section>
         <nav>
            <aside>
                <button id="barline" onClick={()=>setDisplay(true)} ><DehazeIcon/></button>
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

        {display &&
        <div className="sidebar-overlay" onClick={closeMenu}>
          <aside className="sidebar">
              <button
              className="close-btn"
              onClick={closeMenu}
            >
              <CloseIcon />
            </button>
            <ul>
                 <Link to='/'><li>Home</li></Link>
                <Link to='/about'><li>About</li></Link>
               <Link to='/skill'><li>Skills</li></Link>
                <Link to='/project'><li>Projects</li></Link>
                <Link to='/education'><li>Education</li></Link>
                <Link to='/contact'><li>Contact</li></Link>

            </ul>



          </aside>
          
          
          
          </div>}





        </nav>
       </section>
    </>
  )
}

export default Navbar