import React, { useState, useEffect } from 'react';
import './Comparison.css';
import { Check, X, ArrowRight, Loader } from 'lucide-react';
import axios from 'axios';

const Comparison = () => {
    const [allHalls, setAllHalls] = useState([]);
    const [hall1Id, setHall1Id] = useState('');
    const [hall2Id, setHall2Id] = useState('');
    const [halls, setHalls] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHalls = async () => {
            try {
                const response = await axios.get('http://localhost:8080/api/halls');
                setAllHalls(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching halls:", err);
                setError("Failed to load halls. Please try again later.");
                setLoading(false);
            }
        };
        fetchHalls();
    }, []);

    const handleCompare = () => {
        if (!hall1Id || !hall2Id) {
            alert("Please select two halls to compare");
            return;
        }
        if (hall1Id === hall2Id) {
            alert("Please select two different halls");
            return;
        }

        const h1 = allHalls.find(h => h.id.toString() === hall1Id);
        const h2 = allHalls.find(h => h.id.toString() === hall2Id);
        setHalls([h1, h2]);
    };

    const specs = [
        { label: 'Base Price', key: 'basePrice', format: (val) => `₹${val.toLocaleString()}` },
        { label: 'Food Rate/Person', key: 'foodRatePerPerson', format: (val) => `₹${val.toLocaleString()}` },
        { label: 'Max Capacity', key: 'capacity', format: (val) => val },
        { label: 'Venue Type', key: 'type', format: (val) => val },
        { label: 'Location', key: 'city', format: (v, h) => `${h.city}, ${h.state}` }
    ];

    // Assuming amenities is a comma-separated string based on previous context 
    // or we can just check if common keywords exist in it
    const commonAmenities = [
        { label: 'Parking', keyword: 'parking' },
        { label: 'AC', keyword: 'ac' },
        { label: 'Decor', keyword: 'decor' },
        { label: 'Swimming Pool', keyword: 'pool' },
        { label: 'Catering', keyword: 'catering' }
    ];

    const hasAmenity = (hall, keyword) => {
        if (!hall.amenities) return false;
        return hall.amenities.toLowerCase().includes(keyword.toLowerCase());
    };

    if (loading) {
        return (
            <div className="loading-container">
                <Loader className="spinner" />
                <p>Loading venues...</p>
            </div>
        );
    }

    if (error) {
        return <div className="error-container">{error}</div>;
    }

    return (
        <div className="comparison-container">
            <h1 className="section-title">Compare <span>Venues</span></h1>

            <div className="selection-area glass-morphism">
                <div className="selector-group">
                    <div className="selector">
                        <label>First Venue</label>
                        <select value={hall1Id} onChange={(e) => setHall1Id(e.target.value)}>
                            <option value="">Select Venue 1</option>
                            {allHalls.map(h => (
                                <option key={h.id} value={h.id}>{h.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="vs-badge">VS</div>

                    <div className="selector">
                        <label>Second Venue</label>
                        <select value={hall2Id} onChange={(e) => setHall2Id(e.target.value)}>
                            <option value="">Select Venue 2</option>
                            {allHalls.map(h => (
                                <option key={h.id} value={h.id}>{h.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <button className="compare-btn" onClick={handleCompare}>
                    Compare Now <ArrowRight size={20} />
                </button>
            </div>

            {halls.length === 2 && (
                <div className="comparison-table-wrapper glass-morphism animate-in">
                    <table className="comparison-table">
                        <thead>
                            <tr>
                                <th>Features</th>
                                {halls.map(h => (
                                    <th key={h.id}>
                                        <div className="th-content">
                                            {h.imageUrl && <img src={h.imageUrl} alt={h.name} className="table-header-img" />}
                                            <span>{h.name}</span>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {specs.map(spec => (
                                <tr key={spec.key}>
                                    <td className="feature-label">{spec.label}</td>
                                    {halls.map(h => <td key={h.id}>{spec.format(h[spec.key], h)}</td>)}
                                </tr>
                            ))}
                            <tr className="amenity-header">
                                <td colSpan={3}>Amenities & Services</td>
                            </tr>
                            {commonAmenities.map(item => (
                                <tr key={item.label}>
                                    <td className="feature-label">{item.label}</td>
                                    {halls.map(h => (
                                        <td key={h.id}>
                                            {hasAmenity(h, item.keyword) ?
                                                <Check color="#b8860b" /> :
                                                <X color="#dc2626" />
                                            }
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {halls.length === 0 && !loading && (
                <div className="empty-state">
                    <p>Select two venues from the dropdowns above to see their detailed comparison.</p>
                </div>
            )}
        </div>
    );
};

export default Comparison;

