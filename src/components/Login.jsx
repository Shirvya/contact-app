import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login({ onLogin }) {
    const go = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const loginData = (event) => {
        event.preventDefault()
        onLogin(email.trim())
        go('/')
    }

    return (
        <div className="auth-card">
            <h2>Login</h2>
            <form className="auth-form" onSubmit={loginData}>
                <label htmlFor="login-email">Email</label>
                <input
                    id="login-email"
                    type="email"
                    autoComplete="username"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label htmlFor="login-password">Password</label>
                <input
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />

                <button type="submit">Login</button>
            </form>
        </div>
    )
}

export default Login
