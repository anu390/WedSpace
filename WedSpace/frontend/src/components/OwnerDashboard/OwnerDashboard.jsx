import React, { useState, useEffect } from 'react';
import './OwnerDashboard.css';
import { DollarSign, Calendar, Users, Home } from 'lucide-react';
import axios from 'axios';

const OwnerDashboard = () => {
    const [stats, setStats] = useState([
        { label: 'Total Revenue', value: '₹0', icon: <DollarSign />, color: '#4caf50' },
        { label: 'Active Bookings', value: '0', icon: <Calendar />, color: '#2196f3' },
        { label: 'Pending Inquiries', value: '0', icon: <Users />, color: '#ff9800' },
        { label: 'Your Halls', value: '0', icon: <Home />, color: '#9c27b0' }
    ]);
    const [halls, setHalls] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = {
                    headers: { Authorization: `Bearer ${token}` }
                };

                const statsRes = await axios.get('http://localhost:8080/api/owner/stats', config);
                const hallsRes = await axios.get('http://localhost:8080/api/halls/my-halls', config);

                setHalls(hallsRes.data);
                setStats([
                    { label: 'Total Revenue', value: `₹${statsRes.data.totalRevenue.toLocaleString()}`, icon: <DollarSign />, color: '#4caf50' },
                    { label: 'Active Bookings', value: statsRes.data.activeBookings.toString(), icon: <Calendar />, color: '#2196f3' },
                    { label: 'Pending Inquiries', value: statsRes.data.pendingInquiries.toString(), icon: <Users />, color: '#ff9800' },
                    { label: 'Your Halls', value: hallsRes.data.length.toString(), icon: <Home />, color: '#9c27b0' }
                ]);
            } catch (err) {
                console.error("Dashboard fetch error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) return <div className="loading">Loading Dashboard...</div>;

    return (
        <div className="dashboard-container">
            <h1 className="dashboard-title">Owner <span>Panel</span></h1>

            <div className="stats-grid">
                {stats.map((s, i) => (
                    <div key={i} className="stat-card glass-morphism">
                        <div className="stat-icon" style={{ backgroundColor: s.color }}>{s.icon}</div>
                        <div className="stat-data">
                            <p>{s.label}</p>
                            <h3>{s.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="dashboard-content">
                <div className="recent-bookings glass-morphism">
                    <h3>Your Venue Inventory</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Hall Name</th>
                                <th>Location</th>
                                <th>Capacity</th>
                                <th>Base Price</th>
                                <th>Food Rate</th>
                            </tr>
                        </thead>
                        <tbody>
                            {halls.length > 0 ? (
                                halls.map(hall => (
                                    <tr key={hall.id}>
                                        <td><strong>{hall.name}</strong></td>
                                        <td>{hall.city}, {hall.state}</td>
                                        <td>{hall.capacity} Guests</td>
                                        <td>₹{hall.basePrice.toLocaleString()}</td>
                                        <td>₹{hall.foodRatePerPerson}/plate</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>
                                        No halls registered yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="revenue-chart glass-morphism">
                    <h3>Revenue Analytics</h3>
                    <div className="mock-chart">
                        {/* Mock bars */}
                        <div className="bar" style={{ height: '40%' }}><span>Oct</span></div>
                        <div className="bar" style={{ height: '70%' }}><span>Nov</span></div>
                        <div className="bar" style={{ height: '90%' }}><span>Dec</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OwnerDashboard;
