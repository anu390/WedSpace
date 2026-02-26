import React, { useState, useEffect } from 'react';
import './PriceBuilder.css';

const PriceBuilder = ({ basePrice, foodRate }) => {
    const [guests, setGuests] = useState(100);
    const [amenities, setAmenities] = useState({
        ac: false,
        decor: false,
        lighting: false
    });
    const [total, setTotal] = useState(0);

    const amenitiyPrices = {
        ac: 20000,
        decor: 50000,
        lighting: 15000
    };

    useEffect(() => {
        let currentTotal = basePrice + (guests * foodRate);
        if (amenities.ac) currentTotal += amenitiyPrices.ac;
        if (amenities.decor) currentTotal += amenitiyPrices.decor;
        if (amenities.lighting) currentTotal += amenitiyPrices.lighting;
        setTotal(currentTotal);
    }, [guests, amenities, basePrice, foodRate]);

    const toggleAmenity = (name) => {
        setAmenities(prev => ({ ...prev, [name]: !prev[name] }));
    };

    return (
        <div className="price-builder glass-morphism">
            <h3>Dynamic Price <span>Calculator</span></h3>

            <div className="input-row">
                <label>Guest Count:</label>
                <input
                    type="range"
                    min="50"
                    max="2000"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                />
                <span>{guests} Guests</span>
            </div>

            <div className="amenities-selection">
                <label className="checkbox-container">
                    <input type="checkbox" checked={amenities.ac} onChange={() => toggleAmenity('ac')} />
                    Central AC (+₹20k)
                </label>
                <label className="checkbox-container">
                    <input type="checkbox" checked={amenities.decor} onChange={() => toggleAmenity('decor')} />
                    Premium Decor (+₹50k)
                </label>
                <label className="checkbox-container">
                    <input type="checkbox" checked={amenities.lighting} onChange={() => toggleAmenity('lighting')} />
                    Special Lighting (+₹15k)
                </label>
            </div>

            <div className="price-summary">
                <div className="summary-row">
                    <span>Base Venue Price:</span>
                    <span>₹{basePrice.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                    <span>Food ({guests} x ₹{foodRate}):</span>
                    <span>₹{(guests * foodRate).toLocaleString()}</span>
                </div>
                <div className="total-row">
                    <strong>Estimated Total:</strong>
                    <strong>₹{total.toLocaleString()}</strong>
                </div>
            </div>

            <button className="hold-btn">Hold Venue for 2 Hours</button>
        </div>
    );
};

export default PriceBuilder;
