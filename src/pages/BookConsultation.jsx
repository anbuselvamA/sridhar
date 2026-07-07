import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Send, User, Phone, CheckCircle } from 'lucide-react';

const BookConsultation = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'High Court Litigation'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format message for WhatsApp
    const text = `*New Consultation Request*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Service Required:* ${formData.service}%0A%0APlease let me know the available slots.`;
    
    // Open WhatsApp URL
    window.open(`https://wa.me/918838366141?text=${text}`, '_blank');
  };

  return (
    <div className="page-container book-consultation-page">
      <Helmet>
        <title>Book Consultation | Sridhar & Co</title>
        <meta name="description" content="Book a premium legal consultation with Sridhar & Co. We specialize in High Court Litigation, GST Consulting, and Corporate Tax Advisory." />
      </Helmet>

      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="hero-content text-center">
            <h1 className="page-title">Book a <span className="text-gold">Consultation</span></h1>
            <p className="page-subtitle mx-auto">
              Get expert legal advice tailored to your specific needs. Schedule a meeting with our experienced advocates today.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding form-section">
        <div className="container">
          <div className="simple-form-wrapper" style={{ maxWidth: '600px', margin: '0 auto', background: '#11141a', padding: '40px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <form onSubmit={handleSubmit} className="simple-form">
              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '8px', color: '#fff', fontSize: '0.95rem' }}>Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  placeholder="Enter your full name" 
                  required 
                  style={{ width: '100%', padding: '12px 15px', borderRadius: '6px', border: '1px solid #333', background: '#1a1c23', color: '#fff', fontSize: '1rem' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label htmlFor="phone" style={{ display: 'block', marginBottom: '8px', color: '#fff', fontSize: '0.95rem' }}>Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  placeholder="Enter your mobile number" 
                  required 
                  style={{ width: '100%', padding: '12px 15px', borderRadius: '6px', border: '1px solid #333', background: '#1a1c23', color: '#fff', fontSize: '1rem' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '30px' }}>
                <label htmlFor="service" style={{ display: 'block', marginBottom: '8px', color: '#fff', fontSize: '0.95rem' }}>Service Required</label>
                <select 
                  id="service" 
                  name="service" 
                  value={formData.service} 
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '12px 15px', borderRadius: '6px', border: '1px solid #333', background: '#1a1c23', color: '#fff', fontSize: '1rem' }}
                >
                  <option value="High Court Litigation">High Court Litigation</option>
                  <option value="GST Consulting">GST Consulting</option>
                  <option value="Corporate Tax Advisory">Corporate Tax Advisory</option>
                  <option value="General Legal Consultation">General Legal Consultation</option>
                  <option value="Other">Other Services</option>
                </select>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px', fontSize: '1rem' }}>
                Send Enquiry via WhatsApp <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookConsultation;
