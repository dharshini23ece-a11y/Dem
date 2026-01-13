import React from 'react'
import '../component/navbar.css';

function Navbar(){
    return(
        <div className='nav'>
            <div>
                <h1>zerobug</h1>
                <div className='nav-content'>
                <ul className='nav-list'>
                <li><a href="/">Home</a></li>
                <li><a href="/About">About</a></li>
                </ul>

                </div>
            </div>
        </div>
    );

}
export default Navbar;