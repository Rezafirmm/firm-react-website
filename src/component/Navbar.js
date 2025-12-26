import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import { Button } from './Button';
import './Navbar.css';
function Navbar() {
  const [click,setclick] = useState(false);
  const [button,setbutton] = useState(true);

const handleclick = ()=>setclick(!click);
const closemobilemenu=()=>setclick(false);
const showbutton = ()=>{
  if (window.innerWidth <= 960){
    setbutton(false);}
    else{
    setbutton(true);
  }
  };

  useEffect( () => {
    showbutton()
    window.addEventListener('resize' ,showbutton);


  }, [])


  return (
    <>
    {/* create navbar */}
    <nav className="navbar">
    <div className="navbar-container">
      {/* create logo */}
      <Link to="/" className="navbar-logo" onClick={closemobilemenu}>
      FIRM <i className='fab fa-typo3' />
      </Link>
      {/* create drawer icon */}
      <div className='menu-icon' onClick={handleclick}>
        <i className={click ? 'fas fa-times' : 'fas fa-bars'}></i>
      </div>
      {/* create drawer */}
      <ul className={click ? 'nav-menu active' : 'nav-menu'}>
        {/* create drawer item */}
        <li className='nav-item'>
        <Link to='/' className='nav-links' onClick={closemobilemenu}>HOME</Link>
        </li>
        <li className='nav-item'>
        <Link to='/services' className='nav-links' onClick={closemobilemenu}>SERVICES</Link>
        </li>
        <li className='nav-item'>
        <Link to='/product' className='nav-links' onClick={closemobilemenu}>PRODUCT</Link>
        </li>
                <li>
        <Link to='/signup' className='nav-links-mobile' onClick={closemobilemenu}>SIGN UP</Link>
        </li>     
      </ul>
      {button && <Button buttonstyle='btn--outline'>SIGNUP</Button>}
    </div>
    </nav>
    </>
  )
}

export default Navbar
