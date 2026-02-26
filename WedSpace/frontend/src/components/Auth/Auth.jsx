import React, { useState } from 'react';
import './Auth.css';
import { Mail, Lock, User, ArrowRight, UserPlus, LogIn } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'USER',
        hallName: '',
        city: '',
        state: '',
        hallType: 'HOTEL',
        capacity: '',
        basePrice: '',
        foodRatePerPerson: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (isLogin) {
                const response = await axios.post('http://localhost:8080/api/auth/signin', {
                    username: formData.username,
                    password: formData.password
                });
                localStorage.setItem('token', response.data.token);
                navigate('/dashboard');
            } else {
                const signupData = { ...formData };
                // If it's a USER, we can strip out hall details if we want, 
                // but the backend will handle it based on role.
                await axios.post('http://localhost:8080/api/auth/signup', signupData);
                setIsLogin(true);
                alert('Account created! Please login.');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card glass-morphism">
                <div className="auth-header">
                    <div className="auth-icon-circle">
                        {isLogin ? <LogIn size={32} /> : <UserPlus size={32} />}
                    </div>
                    <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                    <p>{isLogin ? 'Enter your details to access your account' : 'Join WedSpace to book your dream venue'}</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {!isLogin && (
                        <div className="input-field">
                            <Mail size={20} />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    )}
                    <div className="input-field">
                        <User size={20} />
                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-field">
                        <Lock size={20} />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {!isLogin && (
                        <div className="role-selection">
                            <span>Register as:</span>
                            <div className="radio-group">
                                <label>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="USER"
                                        checked={formData.role === 'USER'}
                                        onChange={handleChange}
                                    />
                                    Customer
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="OWNER"
                                        checked={formData.role === 'OWNER'}
                                        onChange={handleChange}
                                    />
                                    Hall Owner
                                </label>
                            </div>
                        </div>
                    )}

                    {!isLogin && formData.role === 'OWNER' && (
                        <div className="hall-details-section">
                            <h3>Venue Details</h3>
                            <div className="input-field">
                                <User size={20} />
                                <input
                                    type="text"
                                    name="hallName"
                                    placeholder="Hall Name"
                                    value={formData.hallName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-row">
                                <div className="input-field">
                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="City"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="input-field">
                                    <input
                                        type="text"
                                        name="state"
                                        placeholder="State"
                                        value={formData.state}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="input-field">
                                <select name="hallType" value={formData.hallType} onChange={handleChange}>
                                    <option value="HOTEL">Hotel</option>
                                    <option value="GARDEN">Garden</option>
                                    <option value="BEACH">Beach</option>
                                </select>
                            </div>
                            <div className="input-field">
                                <input
                                    type="number"
                                    name="capacity"
                                    placeholder="Total Capacity (e.g. 500)"
                                    value={formData.capacity}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-field">
                                <input
                                    type="number"
                                    name="basePrice"
                                    placeholder="Base Price (₹)"
                                    value={formData.basePrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-field">
                                <input
                                    type="number"
                                    name="foodRatePerPerson"
                                    placeholder="Food Rate Per Person (₹)"
                                    value={formData.foodRatePerPerson}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    {error && <p className="error-msg">{error}</p>}

                    <button type="submit" className="auth-submit-btn">
                        {isLogin ? 'Login' : 'Sign Up'}
                        <ArrowRight size={20} />
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <span onClick={() => setIsLogin(!isLogin)}>
                            {isLogin ? 'Create one now' : 'Login instead'}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Auth;
