import React from 'react'
import { NavLink } from 'react-router-dom'

function Nav() {
    return (
        <div className="nav">
            <ul>
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/insert">Insert</NavLink></li>
                <li><NavLink to="/view">View</NavLink></li>
                <li><NavLink to="/update">Update</NavLink></li>
                <li><NavLink to="/delete">Delete</NavLink></li>
                <li><NavLink to="/logout">Logout</NavLink></li>
            </ul>
        </div>
    )
}

export default Nav
