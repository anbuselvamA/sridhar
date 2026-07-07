import React from 'react';
import { ArrowRight, PhoneCall, MessageCircle, FileBadge, FileText, Briefcase, Calculator, Scale, Users, ShieldCheck, FileSignature } from 'lucide-react';

const Services = () => {
  return (
    <main className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <div className="services-hero-content">
            <h4 className="text-gold">OUR SERVICES</h4>
            <h1 className="page-title">Services We Offer</h1>
            <div className="hero-short-divider"></div>
            <p className="hero-desc">
              Comprehensive tax, legal and business solutions<br/>
              designed to keep you compliant and your business growing.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="services-main section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle text-gold" style={{ display: 'flex', justifyContent: 'center' }}>WHAT WE DO</h4>
            <div className="section-header">
              <h2 className="title" style={{ color: '#0b1121' }}>Our Professional Services</h2>
            </div>
            <div className="header-bottom-line text-center" style={{ width: '40px', height: '2px', backgroundColor: 'var(--primary-gold)', margin: '15px auto 0' }}></div>
          </div>

          <div className="services-grid-4x2">
            
            {/* Card 1 */}
            <div className="service-card-light">
              <div className="service-icon-circle">
                <FileBadge size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <div className="service-card-body">
                <h3>GST Services</h3>
                <ul className="service-bullet-list">
                  <li>GST Registration</li>
                  <li>GST Return Filing</li>
                  <li>GST Audit & Compliance</li>
                </ul>
                <a href="#" className="read-more-gold">Read More <ArrowRight size={14} /></a>
              </div>
            </div>

            {/* Card 2 */}
            <div className="service-card-light">
              <div className="service-icon-circle">
                <FileText size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <div className="service-card-body">
                <h3>Income Tax Services</h3>
                <ul className="service-bullet-list">
                  <li>Income Tax Filing</li>
                  <li>Tax Planning</li>
                  <li>Tax Notice Handling</li>
                </ul>
                <a href="#" className="read-more-gold">Read More <ArrowRight size={14} /></a>
              </div>
            </div>

            {/* Card 3 */}
            <div className="service-card-light">
              <div className="service-icon-circle">
                <Briefcase size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <div className="service-card-body">
                <h3>Business Registration</h3>
                <ul className="service-bullet-list">
                  <li>MSME Registration</li>
                  <li>Firm / Trust Registration</li>
                  <li>ROC / Company Registration</li>
                </ul>
                <a href="#" className="read-more-gold">Read More <ArrowRight size={14} /></a>
              </div>
            </div>

            {/* Card 4 */}
            <div className="service-card-light">
              <div className="service-icon-circle">
                <Calculator size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <div className="service-card-body">
                <h3>Accounting Services</h3>
                <ul className="service-bullet-list">
                  <li>Book Keeping</li>
                  <li>Accounting</li>
                  <li>CMA Data Reports</li>
                </ul>
                <a href="#" className="read-more-gold">Read More <ArrowRight size={14} /></a>
              </div>
            </div>

            {/* Card 5 */}
            <div className="service-card-light">
              <div className="service-icon-circle">
                <Scale size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <div className="service-card-body">
                <h3>Legal Compliance</h3>
                <ul className="service-bullet-list">
                  <li>Trademark Registration</li>
                  <li>DSC - Digital Signature</li>
                  <li>12A & 80G Registration</li>
                </ul>
                <a href="#" className="read-more-gold">Read More <ArrowRight size={14} /></a>
              </div>
            </div>

            {/* Card 6 */}
            <div className="service-card-light">
              <div className="service-icon-circle">
                <Users size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <div className="service-card-body">
                <h3>TDS & MSME Services</h3>
                <ul className="service-bullet-list">
                  <li>TDS Registration & Filing</li>
                  <li>TDS Return Filing</li>
                  <li>MSME Udyam Registration</li>
                </ul>
                <a href="#" className="read-more-gold">Read More <ArrowRight size={14} /></a>
              </div>
            </div>

            {/* Card 7 */}
            <div className="service-card-light">
              <div className="service-icon-circle">
                <ShieldCheck size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <div className="service-card-body">
                <h3>Reports & Certifications</h3>
                <ul className="service-bullet-list">
                  <li>FSSAI Registration</li>
                  <li>Bank Project Reports</li>
                  <li>CMA Data Reports</li>
                </ul>
                <a href="#" className="read-more-gold">Read More <ArrowRight size={14} /></a>
              </div>
            </div>

            {/* Card 8 */}
            <div className="service-card-light">
              <div className="service-icon-circle">
                <FileSignature size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <div className="service-card-body">
                <h3>Other Services</h3>
                <ul className="service-bullet-list">
                  <li>Digital Signature (DSC)</li>
                  <li>Company ROC Filings</li>
                  <li>All High Court Matters</li>
                </ul>
                <a href="#" className="read-more-gold">Read More <ArrowRight size={14} /></a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services CTA */}
      <section className="services-cta">
        <div className="container">
          <div className="services-cta-inner">
            <div className="cta-info">
              <div className="cta-icon-box">
                <PhoneCall size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <div className="cta-text">
                <h4>Need any of these services?</h4>
                <h2>We are here to help you!</h2>
                <p>Talk to our experts and get the right solution for your business.</p>
              </div>
            </div>
            <div className="cta-buttons">
              <button className="btn-primary">
                <PhoneCall size={18} /> Call Us Now
              </button>
              <button className="btn-outline-light">
                <MessageCircle size={18} /> WhatsApp Us
              </button>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Services;
