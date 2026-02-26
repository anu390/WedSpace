import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HallCard from '../HallCard/HallCard';
import { Search, Filter, MapPin, Loader2 } from 'lucide-react';
import './SearchPage.css';

const SearchPage = () => {
    const [halls, setHalls] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        city: '',
        type: '',
        maxPrice: ''
    });

    const fetchHalls = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filters.city) params.append('city', filters.city);
            if (filters.type) params.append('type', filters.type);
            if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);

            const response = await axios.get(`http://localhost:8080/api/halls/search?${params.toString()}`);
            setHalls(response.data);
        } catch (error) {
            console.error("Error fetching halls:", error);
            // Fallback for demo if backend search isn't full yet
            const response = await axios.get(`http://localhost:8080/api/halls`);
            setHalls(response.data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHalls();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchHalls();
    };

    return (
        <div className="search-page">
            <div className="search-header glass-morphism">
                <form className="search-form" onSubmit={handleSearch}>
                    <div className="search-input-group">
                        <MapPin size={20} />
                        <input
                            type="text"
                            placeholder="City"
                            value={filters.city}
                            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                        />
                    </div>
                    <div className="search-input-group">
                        <Filter size={20} />
                        <select
                            value={filters.type}
                            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                        >
                            <option value="">All Types</option>
                            <option value="HOTEL">Hotel</option>
                            <option value="GARDEN">Garden</option>
                            <option value="BEACH">Beach</option>
                        </select>
                    </div>
                    <div className="search-input-group">
                        <span className="currency">₹</span>
                        <input
                            type="number"
                            placeholder="Max Price"
                            value={filters.maxPrice}
                            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="search-page-btn">
                        <Search size={20} />
                        Search
                    </button>
                </form>
            </div>

            <div className="results-container">
                {loading ? (
                    <div className="loading-state">
                        <Loader2 className="animate-spin" size={48} />
                        <p>Finding perfect venues...</p>
                    </div>
                ) : halls.length > 0 ? (
                    <div className="hall-grid">
                        {halls.map(hall => (
                            <HallCard
                                key={hall.id}
                                name={hall.name}
                                location={`${hall.city}, ${hall.state}`}
                                capacity={hall.capacity}
                                price={`₹${hall.basePrice.toLocaleString()}`}
                                image={hall.imageUrl || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800'}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="no-results">
                        <h3>No venues found matching your criteria.</h3>
                        <p>Try adjusting your filters or location.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchPage;
