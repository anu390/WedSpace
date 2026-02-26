import React, { useState } from 'react';
import './Home.css';
import { Search, MapPin, Users, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HallCard from '../HallCard/HallCard';

const Home = () => {
    const [search, setSearch] = useState({ city: '', type: '', guests: '' });
    const navigate = useNavigate();

    const handleSearch = () => {
        const params = new URLSearchParams();
        if (search.city) params.append('city', search.city);
        if (search.type && search.type !== 'Select Type') params.append('type', search.type.toUpperCase());
        navigate(`/search?${params.toString()}`);
    };

    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1 className="hero-title">Your Forever Starts With the <br />Perfect<span> Venue.</span></h1>
                    <p className="hero-subtitle">Pick it. Book it. Bloom it.</p>

                    <div className="search-bar-container glass-morphism">
                        <div className="search-field">
                            <MapPin size={20} className="icon" />
                            <div className="input-group">
                                <label>Location</label>
                                <input
                                    type="text"
                                    placeholder="Where is your event?"
                                    value={search.city}
                                    onChange={(e) => setSearch({ ...search, city: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="divider"></div>
                        <div className="search-field">
                            <Users size={20} className="icon" />
                            <div className="input-group">
                                <label>Guests</label>
                                <input
                                    type="number"
                                    placeholder="How many guests?"
                                    value={search.guests}
                                    onChange={(e) => setSearch({ ...search, guests: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="divider"></div>
                        <div className="search-field">
                            <Calendar size={20} className="icon" />
                            <div className="input-group">
                                <label>Venue Type</label>
                                <select
                                    value={search.type}
                                    onChange={(e) => setSearch({ ...search, type: e.target.value })}
                                >
                                    <option>Select Type</option>
                                    <option value="HOTEL">Hotel</option>
                                    <option value="GARDEN">Garden</option>
                                    <option value="BEACH">Beach</option>
                                </select>
                            </div>
                        </div>
                        <button className="hero-search-btn" onClick={handleSearch}>
                            <Search size={24} />
                        </button>
                    </div>
                </div>
            </section>

            <section className="featured-section">
                <h2 className="section-title">Handpicked <span>Venues</span> for You</h2>
                <div className="hall-grid">
                    {/* Placeholder for HallCards */}
                    <HallCard
                        name="The Grand Heritage"
                        location="Chennai, Tamil Nadu"
                        capacity="500-1000"
                        price="₹1,50,000"
                        image="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800"
                    />
                    <HallCard
                        name="Ocean Breeze Resort"
                        location="Goa, Beachfront"
                        capacity="200-500"
                        price="₹2,75,000"
                        image="https://images.unsplash.com/photo-1544254845-e6f77d341b5a?auto=format&fit=crop&q=80&w=800"
                    />
                    <HallCard
                        name="Royal Garden Estate"
                        location="Jaipur, Rajasthan"
                        capacity="1000+"
                        price="₹4,00,000"
                        image="https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&q=80&w=800"
                    />
                </div>
            </section>
        </div>
    );
};

export default Home;
