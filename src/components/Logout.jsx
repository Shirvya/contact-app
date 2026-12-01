import React from 'react'
import { Link } from 'react-router-dom'

function Logout({ onLogout }) {
    return (
        <div className="auth-card">
            <h2>Logout</h2>
            <p>Are you sure you want to log out?</p>
            <div className="auth-actions">
                <button type="button" onClick={onLogout}>Yes, log out</button>
                <Link to="/">Stay signed in</Link>
            </div>
        </div>
    )
}

export default Logout
