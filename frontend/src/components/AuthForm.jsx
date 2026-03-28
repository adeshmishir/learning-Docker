import React, { useState } from 'react';
import axios from 'axios';

const AuthForm = ({ type }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = type === 'login' ? 'http://backend:5000/api/login' : 'http://localhost:5000/api/signup';
        try {
            const response = await axios.post(url, { username, password });
            alert(response.data.message);
        } catch (error) {
            alert(error.response?.data?.message || 'Something went wrong');
        }
    };

    return (
        <div className="auth-form">
            <h2>{type === 'login' ? 'Login' : 'Signup'}</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">{type === 'login' ? 'Login' : 'Signup'}</button>
            </form>
        </div>
    );
};

export default AuthForm;
