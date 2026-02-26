import React from 'react';
import './Payment.css';
import { Smartphone, CreditCard } from 'lucide-react';

const Payment = () => {
    return (
        <div className="payment-container glass-morphism">
            <h2 className="payment-title">Select Payment <span>Method</span></h2>
            <div className="payment-options">
                <div className="upi-options">
                    <button className="payment-btn gpay">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/512px-Google_Pay_Logo.svg.png" alt="GPay" />
                        <span>Pay with GPay</span>
                    </button>
                    <button className="payment-btn phonepe">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/PhonePe_Logo.svg/512px-PhonePe_Logo.svg.png" alt="PhonePe" />
                        <span>Pay with PhonePe</span>
                    </button>
                </div>

                <div className="card-payment">
                    <h3>Or use Credit/Debit Card</h3>
                    <div className="card-form">
                        <input type="text" placeholder="Card Number" />
                        <div className="row">
                            <input type="text" placeholder="MM/YY" />
                            <input type="text" placeholder="CVV" />
                        </div>
                        <button className="pay-now-btn">Pay ₹1,50,000</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
