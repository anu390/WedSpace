import React from 'react';
import { MapPin, Users, Star } from 'lucide-react';
import './HallCard.css';

const HallCard = ({ name, location, capacity, price, image }) => {
    return (
        <div className="hall-card">
            <div className="hall-image-wrapper">
                <img src={image} alt={name} />
                <div className="hall-rating">
                    <Star size={14} fill="#f59e0b" color="#f59e0b" />
                    <span>4.8</span>
                </div>
            </div>
            <div className="hall-details">
                <h3 className="hall-name">{name}</h3>
                <div className="hall-info-row">
                    <MapPin size={16} />
                    <span>{location}</span>
                </div>
                <div className="hall-info-row">
                    <Users size={16} />
                    <span>Capacity: {capacity}</span>
                </div>
                <div className="hall-footer">
                    <div className="hall-price">
                        <span className="price-label">Starts from</span>
                        <span className="price-value">{price}</span>
                    </div>
                    <button className="view-btn">View Details</button>
                </div>
            </div>
        </div>
    );
};

export default HallCard;
