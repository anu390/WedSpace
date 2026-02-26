import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Monitor, User, MessageCircle, Heart } from 'lucide-react';
import logo from '../../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar glass-morphism">
            <div className="nav-container">
                <Link to="/" className="nav-logo brand">
                    <img src={logo} alt="BloomSpot Logo" className="logo-img" />
                    <span>BloomSpot</span>
                </Link>

                <div className="nav-links">
                    <Link to="/search" className="nav-item">
                        <Search size={20} />
                        <span>Find Halls</span>
                    </Link>
                    <Link to="/compare" className="nav-item">
                        <Heart size={20} />
                        <span>Compare</span>
                    </Link>
                    <Link to="/dashboard" className="nav-item">
                        <Monitor size={20} />
                        <span>Dashboard</span>
                    </Link>
                </div>

                <div className="nav-actions">
                    <Link to="/login" className="login-btn">
                        <User size={18} />
                        <span>Login / Sign Up</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
