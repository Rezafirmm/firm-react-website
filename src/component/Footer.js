import React from 'react'
import {Button} from './Button'
import './Footer.css';
import { Link } from 'react-router-dom';
function Footer() {
  return (
    <div className='footer-container'>
      <section className='footer-subscription'>
        <p className='footer-subscription-heading'>
            join to my website for more imformation
        </p>
        <p className='footer-subscription-text'>
            You can unsubscribe at any time
        </p>
        <div className='input-areas'>
            <form>
                <input 
                type='email'
                name='email'
                placeholder='your email'
                className='footer-input'
                />
                <Button buttonstyle='btn--outline'>subscribe</Button>
            </form>
        </div>
      </section>
      <div className='footer-links'>
        <div className='footer-link-wrapper'> 
            <div className='footer-link-items'>
                <h2>about us</h2>
                <Link to='/sign-up'> how it work </Link>
                <Link to='/'> test </Link>
                <Link to='/'> careers </Link>
                <Link to='/'> inventors </Link>
                <Link to='/'> terms of services </Link>
            </div>
            <div className='footer-link-items'>
                <h2>about us</h2>
                <Link to='/sign-up'> how it work </Link>
                <Link to='/'> test </Link>
                <Link to='/'> careers </Link>
                <Link to='/'> inventors </Link>
                <Link to='/'> terms of services </Link>
            </div>
        </div>
                <div className='footer-link-wrapper'> 
            <div className='footer-link-items'>
                <h2>about us</h2>
                <Link to='/sign-up'> how it work </Link>
                <Link to='/'> test </Link>
                <Link to='/'> careers </Link>
                <Link to='/'> inventors </Link>
                <Link to='/'> terms of services </Link>
            </div>
            <div className='footer-link-items'>
                <h2>about us</h2>
                <Link to='/sign-up'> how it work </Link>
                <Link to='/'> test </Link>
                <Link to='/'> careers </Link>
                <Link to='/'> inventors </Link>
                <Link to='/'> terms of services </Link>
            </div>
        </div>
      </div>
      <section className='social-media'>
        <div className='social-media-wrap'>
            <div className='footer-logo'>
                <Link to='/' className='social-logo'> 
                FIRM <i className='fab fa-typo3' />
                </Link>
            </div>
            <small className='website-rights'>FIRM . 2025</small>
            <div className='social-icons'>
                <Link className='social-icon-link facebook'
                to="/"
                target='_blank'
                aria-label='Facebook;'
                > 
                    <i className='fab fa-facebook-f'/>
                </Link>
                <Link className='social-icon-link instagram'
                to="/"
                target='_blank'
                aria-label='instagram;'
                > 
                    <i className='fab fa-instagram'/>
                </Link>
                <Link className='social-icon-link youtube'
                to="/"
                target='_blank'
                aria-label='youtube;'
                > 
                    <i className='fab fa-youtube'/>
                </Link>
                <Link className='social-icon-link linkedin'
                to="/"
                target='_blank'
                aria-label='linkedin;'
                > 
                    <i className='fab fa-linkedin'/>
                </Link>
            </div>
        </div>
      </section>
    </div>
  )
}

export default Footer
