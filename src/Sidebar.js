import img1 from './images/home.svg';
import img2 from './images/explore.svg';
import img3 from './images/library.svg';
import img4 from './images/originals.svg';

import './style.css'
const Sidebar=()=>{
   return (
        <section className="sidebar">
            <div className="sidebar-links">
                <img src={img1}  alt='home' />
                <div>Home</div>
            </div>
            <div className="sidebar-links">
                <img src={img2}  alt='home' />
                <div>Explore</div>
            </div>
            <div className="sidebar-links">
                <img src={img3}  alt='home' />
                <div>Library</div>
            </div>
            <div className="sidebar-links">
                <img src={img4}  alt='home' />
                <div>Originals</div>
            </div>
        </section>
   )
}

export default Sidebar