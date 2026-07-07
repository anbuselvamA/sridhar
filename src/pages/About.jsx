import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Briefcase, Clock, ShieldCheck, Target, Handshake, UsersRound, ChevronRight } from 'lucide-react';

const About = () => {
  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">About Us</h1>
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <ChevronRight size={14} /> <span>About Us</span>
          </div>
        </div>
      </section>

      {/* The Profile Section (Dark) */}
      <section className="profile-section">
        <div className="container">
          <div className="profile-grid">
            
            {/* Left Content */}
            <div className="profile-left">
              <div className="profile-subtitle">THE PROFILE</div>
              <h2 className="profile-title">
                A. Thirumaran (Gopi), <span className="profile-title-gold">B.A., LL.B.</span>
              </h2>
              <p className="profile-desc">
                An esteemed advocate practicing at the Madras High Court, known for a strategic approach and unwavering commitment to client success. His dual expertise in core litigation and complex tax structures makes him a unique asset for both individual and corporate clients.
              </p>
              <p className="profile-desc">
                With a foundation built on transparency and ethical practice, he has successfully navigated numerous high-stakes cases and regulatory compliance projects across Tamil Nadu.
              </p>
              
              <div className="profile-stats">
                <div className="profile-stat-item">
                  <div className="profile-stat-value">500+</div>
                  <div className="profile-stat-label">CASES WON</div>
                </div>
                <div className="profile-stat-item">
                  <div className="profile-stat-value">1k+</div>
                  <div className="profile-stat-label">GST FILINGS</div>
                </div>
              </div>
            </div>

            {/* Right Image Grid */}
            <div className="profile-images-grid">
              <div className="profile-img-col-1">
                <img src="/law-book.jpg" alt="Law Book" className="profile-img img-law-book" loading="lazy" decoding="async" width="400" height="500" />
              </div>
              <div className="profile-img-col-2">
                <img src="/high-court.jpg" alt="Madras High Court" className="profile-img img-high-court" loading="lazy" decoding="async" width="400" height="500" />
                <div className="profile-logo-box">
                  <img src="/gold-logo.png" alt="Logo" loading="lazy" decoding="async" width="80" height="80" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default About;
