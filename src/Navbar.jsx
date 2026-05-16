import React from 'react'
import {Link} from 'react-router-dom'
function Navbar() {
  return (
    <div
        style={{display:"flex",gap:"10px"}}
    >
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/Resume">Resume</Link>
        <Link to="/skills">skills</Link>


    </div>
  )
}


export default Navbar