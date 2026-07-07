import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Phone, 
  MessageCircle, 
  CheckCircle,
  Heart,
  User,
  Mail,
  Send,
  Briefcase,
  FileText,
  Award,
  Clock,
  Scale,
  UserCheck,
  Gavel,
  Users,
  Home as HomeIcon,
  ShoppingBag,
  FileSignature,
  Files,
  FileBadge,
  Building2,
  Fingerprint,
  Landmark,
  BarChart4,
  Calculator,
  Laptop2,
  ShieldCheck,
  Building,
  Calendar,
  Star,
  ChevronLeft,
  ChevronRight,
  Globe,
  MessageSquare,
  ArrowRight,
  Share2,
  Camera,
  Video,
  MapPin,
  PhoneCall,
  ChevronDown,
  Tag,
  Lock,
  UserCog,
  FileCog,
  FileCheck,
  Headphones,
  Menu
} from 'lucide-react';
import { Wallet, Utensils, Store, BookOpen, Key } from 'lucide-react';
import '../App.css';
const Home = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const servicesData = [
    { id: 1, title: 'High Court Litigation', desc: 'Representing clients in Madras High Court with focus on writ petitions and appeals.', icon: <Scale size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Legal' },
    { id: 2, title: 'Civil & Criminal', desc: 'Comprehensive legal support for property disputes and criminal defense matters.', icon: <Users size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Legal' },
    { id: 3, title: 'GST Registration', desc: 'End-to-end support for new GST registrations and migration for all businesses.', icon: <FileText size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Tax' },
    { id: 4, title: 'GST Returns', desc: 'Timely and accurate monthly/quarterly return filing to ensure 100% compliance.', icon: <FileCheck size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Tax' },
    { id: 5, title: 'Income Tax', desc: 'ITR filing, tax planning, and representation for scrutiny cases and assessments.', icon: <Wallet size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Tax' },
    { id: 6, title: 'Company Setup', desc: 'Pvt Ltd, LLP, and OPC registration with full ROC compliance and documentation.', icon: <Building size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Business Setup' },
    { id: 7, title: 'Trademark', desc: 'Protection of your brand identity through expert trademark search and filing.', icon: <ShieldCheck size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Legal' },
    { id: 8, title: 'FSSAI License', desc: 'Streamlined processing for food safety licenses and hygiene certifications.', icon: <Utensils size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Business Setup' },
    { id: 9, title: 'MSME/Udyam', desc: 'Registering for government benefits and MSME schemes for small businesses.', icon: <Store size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Business Setup' },
    { id: 10, title: 'Book Keeping', desc: 'Professional accounting and financial statement maintenance for your audit needs.', icon: <BookOpen size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Tax' },
    { id: 11, title: 'Project Reports', desc: 'Detailed financial projections and reports for bank loans and investor presentations.', icon: <BarChart4 size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Business Setup' },
    { id: 12, title: 'DSC Services', desc: 'Digital Signature Certificates (Class 2 & 3) for secure online filings.', icon: <Key size={28} strokeWidth={1.5} className="dark-service-icon" />, category: 'Legal' }
  ];

  const categories = ['All', 'Legal', 'Tax', 'Business Setup'];
  
  const filteredServices = activeCategory === 'All' 
    ? servicesData 
    : servicesData.filter(service => service.category === activeCategory);

  const faqData = [
    {
      question: "How long does GST registration typically take?",
      answer: "GST registration typically takes 2-6 working days, provided all submitted documents are accurate and complete."
    },
    {
      question: "What documents are required for High Court appeals?",
      answer: "You will need the original case files, previous judgments, your identity proofs, and a signed vakalatnama."
    },
    {
      question: "Do you handle Trademark opposition cases?",
      answer: "Yes, we handle the complete process of trademark opposition, from filing notices to attending hearings on your behalf."
    }
  ];

  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": "A. Thirumaran (Gopi)",
    "description": "Expert Advocate and GST Consultant based in Vriddhachalam and Chennai.",
    "telephone": "+91-88383-66141",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Advocate Chamber, Near Sub-Court",
      "addressLocality": "Vriddhachalam",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "IN"
    }
  };

  return (
    <main>
      <Helmet>
        <title>A. Thirumaran | Legal & Tax Consultancy</title>
        <meta name="description" content="A. Thirumaran (Gopi) - Expert Advocate and GST Consultant offering top-tier legal representation and tax advisory in Vriddhachalam & Chennai." />
        <link rel="canonical" href="https://yourwebsite.com/" />
        <meta property="og:title" content="A. Thirumaran | Legal & Tax Consultancy" />
        <meta property="og:description" content="A. Thirumaran (Gopi) - Expert Advocate and GST Consultant offering top-tier legal representation and tax advisory in Vriddhachalam & Chennai." />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container split-hero">
          
          <div className="hero-content">
            <h1 className="hero-main-title">Justice. Trust.<br/><span className="text-gold">Professional<br/>Excellence.</span></h1>
            
            <p className="hero-desc mt-3">
              Dedicated legal representation with a focus on integrity. Specialized in High Court litigation, GST consulting, and corporate tax advisory.
            </p>

            <div className="hero-buttons">
              <a href="#consultation" className="btn-primary hero-btn" style={{ textDecoration: 'none' }}>
                BOOK CONSULTATION
              </a>
              <button className="btn-secondary hero-btn">
                WHATSAPP NOW
              </button>
            </div>
          </div>

          <div className="hero-image-wrapper hide-on-mobile">
            <img src="/hero-lawyer.png" alt="High Court Advocate" className="hero-lawyer-img" loading="eager" />
            
            <div className="hero-floating-badge">
              <div className="floating-badge-value text-gold">15+ Years</div>
              <div className="floating-badge-label">LEGAL EXPERTISE</div>
            </div>
          </div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="stats bg-white">
        <div className="container stats-grid">
          <div className="stat-item">
            <div className="stat-icon-wrapper">
              <Award size={24} strokeWidth={1.5} className="stat-icon" />
            </div>
            <div className="stat-text">
              <div className="stat-value">10+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon-wrapper">
              <Users size={24} strokeWidth={1.5} className="stat-icon" />
            </div>
            <div className="stat-text">
              <div className="stat-value">1000+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon-wrapper">
              <Briefcase size={24} strokeWidth={1.5} className="stat-icon" />
            </div>
            <div className="stat-text">
              <div className="stat-value">15+</div>
              <div className="stat-label">Pro Services</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon-wrapper">
              <Clock size={24} strokeWidth={1.5} className="stat-icon" />
            </div>
            <div className="stat-text">
              <div className="stat-value">Fast</div>
              <div className="stat-label">Response</div>
            </div>
          </div>
        </div>
      </section>

      {/* The Profile Section (Replacing old About Us) */}
      <section id="about" className="profile-section">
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

      {/* Dark Services Section */}
      <section id="services" className="dark-services-section">
        <div className="container">
          <h2 className="dark-services-title" style={{ marginTop: '1rem' }}>Our Services</h2>
          
          {/* Legal Services */}
          <h3 className="category-section-title">Legal & Litigation</h3>
          <div className="dark-services-grid mb-5">
            {servicesData.filter(s => s.category === 'Legal').map(service => (
              <div className="dark-service-card" key={service.id}>
                {service.icon}
                <h3>{service.title}</h3>
              </div>
            ))}
          </div>

          {/* Tax Services */}
          <h3 className="category-section-title">Tax & Accounting</h3>
          <div className="dark-services-grid mb-5">
            {servicesData.filter(s => s.category === 'Tax').map(service => (
              <div className="dark-service-card" key={service.id}>
                {service.icon}
                <h3>{service.title}</h3>
              </div>
            ))}
          </div>

          {/* Business Services */}
          <h3 className="category-section-title">Business Setup & Advisory</h3>
          <div className="dark-services-grid">
            {servicesData.filter(s => s.category === 'Business Setup').map(service => (
              <div className="dark-service-card" key={service.id}>
                {service.icon}
                <h3>{service.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Roles & Recognition Section */}
      <section className="dark-roles-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="roles-subtitle">ROLES & RECOGNITION</div>
          <h2 className="roles-title">Pillars of Practice</h2>
          
          <div className="roles-grid">
            <div className="role-card">
              <h3>Advocate</h3>
              <p>Madras High Court &<br/>Subordinate Courts</p>
            </div>
            <div className="role-card">
              <h3>GST Consultant</h3>
              <p>Strategic Advisory &<br/>Compliance Expert</p>
            </div>
            <div className="role-card">
              <h3>Legal Rights</h3>
              <p>Executive Member of<br/>Rights Organization</p>
            </div>
            <div className="role-card">
              <h3>Chief Reporter</h3>
              <p>Leading Voice in Legal<br/>Journalism</p>
            </div>
          </div>
        </div>
      </section>





      {/* Contact/Offices Section */}
      <section className="dark-contact-section">
        <div className="container contact-container">
          
          {/* Left Side: Contact Details */}
          <div className="contact-info">
            <h4 className="contact-subtitle">CONNECT</h4>
            <h2 className="contact-title">Visit Our Offices</h2>
            
            <div className="office-location">
              <div className="office-icon-box">
                <MapPin size={24} strokeWidth={1.5} />
              </div>
              <div className="office-details">
                <h3>MAIN OFFICE (VRIDDHACHALAM)</h3>
                <p>Advocate Chamber, Near Sub-Court,<br/>Vriddhachalam, Cuddalore District.</p>
              </div>
            </div>

            <div className="office-location">
              <div className="office-icon-box">
                <Landmark size={24} strokeWidth={1.5} />
              </div>
              <div className="office-details">
                <h3>VIRUDHACHALAM OFFICE</h3>
                <p>Virudhachalam,<br/>Cuddalore District, Tamil Nadu.</p>
              </div>
            </div>

            <div className="contact-direct">
              <div className="contact-row">
                <Phone size={18} className="contact-icon" />
                <span>88383 66141</span>
              </div>
              <div className="contact-row">
                <Phone size={18} className="contact-icon" />
                <span>97902 32179</span>
              </div>
              <div className="contact-row">
                <Mail size={18} className="contact-icon" />
                <span>legalrightsgopi@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Right Side: Map/Image Placeholder */}
          <div className="contact-map">
            <div className="map-placeholder" style={{ padding: 0, overflow: 'hidden' }}>
              <iframe 
                src="https://maps.google.com/maps?q=Virudhachalam&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, width: '100%', height: '100%', minHeight: '300px' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
            <div className="office-hours-box">
              <div className="hours-subtitle">OFFICE HOURS</div>
              <div className="hours-time">Mon - Sat: 10:00 AM - 08:00 PM</div>
            </div>
          </div>

        </div>
      </section>
      <section id="consultation" className="home-consultation-section section-padding" style={{ backgroundColor: '#050a15' }}>
        <div className="container">
          <div className="home-consultation-wrapper animate-fade-in-up" style={{ maxWidth: '500px', margin: '0 auto', background: '#11141a', padding: '40px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
            
            <div className="consultation-header animate-fade-in-up animate-delay-1" style={{ display: 'flex', alignItems: 'center', marginBottom: '30px', gap: '15px' }}>
              <h2 style={{ fontSize: '1.1rem', letterSpacing: '2px', color: 'var(--primary-gold)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                YOUR DETAILS <Heart size={16} fill="var(--primary-gold)" strokeWidth={0} />
              </h2>
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, rgba(212, 175, 55, 0.5), transparent)' }}></div>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const text = `*New Consultation Request*%0A%0A*Name:* ${formData.get('name')}%0A*Phone:* ${formData.get('phone')}%0A*Email:* ${formData.get('email')}%0A*Service:* ${formData.get('service')}`;
              window.open(`https://wa.me/918838366141?text=${text}`, '_blank');
            }} className="consultation-form">
              
              <div className="form-group animate-fade-in-up animate-delay-2" style={{ marginBottom: '25px' }}>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '10px', color: '#fff', fontSize: '0.95rem', fontWeight: '600' }}>Full Name <span style={{color: 'var(--primary-gold)'}}>*</span></label>
                <div className="input-with-icon" style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-gold)' }} />
                  <input 
                    type="text" id="name" name="name" placeholder="Enter your full name" required 
                    style={{ width: '100%', padding: '14px 15px 14px 45px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: '#1a1c23', color: '#fff', fontSize: '1rem', outline: 'none', transition: 'all 0.3s' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary-gold)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
              </div>

              <div className="form-group animate-fade-in-up animate-delay-3" style={{ marginBottom: '25px' }}>
                <label htmlFor="phone" style={{ display: 'block', marginBottom: '10px', color: '#fff', fontSize: '0.95rem', fontWeight: '600' }}>Phone Number <span style={{color: 'var(--primary-gold)'}}>*</span></label>
                <div className="input-with-icon" style={{ position: 'relative' }}>
                  <Phone size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-gold)' }} />
                  <input 
                    type="tel" id="phone" name="phone" placeholder="10-digit mobile number" required 
                    style={{ width: '100%', padding: '14px 15px 14px 45px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: '#1a1c23', color: '#fff', fontSize: '1rem', outline: 'none', transition: 'all 0.3s' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary-gold)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
              </div>

              <div className="form-group animate-fade-in-up animate-delay-4" style={{ marginBottom: '25px' }}>
                <label htmlFor="email" style={{ display: 'block', marginBottom: '10px', color: '#fff', fontSize: '0.95rem', fontWeight: '600' }}>Email Address <span style={{color: 'var(--primary-gold)'}}>*</span></label>
                <div className="input-with-icon" style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-gold)' }} />
                  <input 
                    type="email" id="email" name="email" placeholder="Enter your email address" required 
                    style={{ width: '100%', padding: '14px 15px 14px 45px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: '#1a1c23', color: '#fff', fontSize: '1rem', outline: 'none', transition: 'all 0.3s' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary-gold)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
              </div>

              <div className="form-group animate-fade-in-up animate-delay-4" style={{ marginBottom: '35px' }}>
                <label htmlFor="service" style={{ display: 'block', marginBottom: '10px', color: '#fff', fontSize: '0.95rem', fontWeight: '600' }}>Service Required <span style={{color: 'var(--primary-gold)'}}>*</span></label>
                <div className="input-with-icon" style={{ position: 'relative' }}>
                  <Briefcase size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-gold)' }} />
                  <select 
                    id="service" name="service" required defaultValue=""
                    style={{ width: '100%', padding: '14px 15px 14px 45px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: '#1a1c23', color: '#fff', fontSize: '1rem', outline: 'none', transition: 'all 0.3s', appearance: 'none' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary-gold)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  >
                    <option value="" disabled>Select a service</option>
                    <option value="High Court Litigation">High Court Litigation</option>
                    <option value="Civil & Criminal Cases">Civil & Criminal Cases</option>
                    <option value="GST Registration & Returns">GST Registration & Returns</option>
                    <option value="Income Tax">Income Tax</option>
                    <option value="Company Setup">Company Setup</option>
                    <option value="Trademark & Licenses">Trademark & Licenses</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown size={18} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
                </div>
              </div>

              <button type="submit" className="btn-primary btn-pulse animate-fade-in-up animate-delay-4" style={{ width: '100%', padding: '16px', fontSize: '1.05rem', display: 'flex', justifyContent: 'center', gap: '10px', alignItems: 'center' }}>
                Send Enquiry via WhatsApp <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-container">
          <div className="cta-content">
            <h2>Need GST Registration or Tax Consultation?</h2>
            <p>Talk directly with our experts today and grow your business without worries.</p>
          </div>
          <div className="cta-actions">
            <Button size="lg" className="bg-[#d4af37] text-black hover:bg-[#b5952f] gap-2">
              <PhoneCall size={18} /> Call Us Now
            </Button>
            <Button size="lg" variant="outline" className="gap-2 text-[#d4af37] border-[#d4af37] hover:bg-[#d4af37]/10 bg-transparent">
              <MessageCircle size={18} /> WhatsApp Now
            </Button>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Home;