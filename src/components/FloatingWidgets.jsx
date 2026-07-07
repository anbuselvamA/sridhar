import React from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';

const FloatingWidgets = () => {
  return (
    <div className="floating-widgets">
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/918838366141" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="floating-btn whatsapp-btn"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>

      {/* Call Button */}
      <a 
        href="tel:+918838366141"
        className="floating-btn call-btn visible"
        aria-label="Call us"
        style={{ backgroundColor: '#2563eb', color: '#fff' }}
      >
        <PhoneCall size={24} />
      </a>
    </div>
  );
};

export default FloatingWidgets;
