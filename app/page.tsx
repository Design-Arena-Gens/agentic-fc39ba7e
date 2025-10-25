'use client'

import { FormEvent, useState } from 'react'

export default function Home() {
  const [formStatus, setFormStatus] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus('Message sent! We\'ll get back to you soon.')
    setTimeout(() => setFormStatus(''), 5000)
  }

  return (
    <>
      <header>
        <nav>
          <div className="logo">DREAM FINDS</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <h1>Dream Finds Company</h1>
          <p>Transform Your Digital Presence Into Real Results</p>
          <a href="#contact" className="cta-button">Get Started Today</a>
        </section>

        <section id="services" className="services">
          <div className="container">
            <h2 className="section-title">Our Services</h2>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">🎯</div>
                <h3>Digital Strategy</h3>
                <p>Comprehensive digital marketing strategies tailored to your business goals. We analyze your market and create data-driven plans for success.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">📱</div>
                <h3>Social Media Marketing</h3>
                <p>Engage your audience across all platforms. From content creation to community management, we build meaningful connections with your customers.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">🔍</div>
                <h3>SEO Optimization</h3>
                <p>Rank higher on search engines and drive organic traffic. Our SEO experts use proven techniques to boost your visibility online.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">💰</div>
                <h3>PPC Advertising</h3>
                <p>Maximize ROI with targeted ad campaigns. We manage Google Ads, Facebook Ads, and more to deliver qualified leads to your business.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">✍️</div>
                <h3>Content Marketing</h3>
                <p>Tell your brand story with compelling content. Our creative team produces blogs, videos, and graphics that resonate with your audience.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">📊</div>
                <h3>Analytics & Reporting</h3>
                <p>Track your success with detailed analytics. We provide transparent reporting and insights to continuously optimize your campaigns.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-item">
                <h3>500+</h3>
                <p>Clients Served</p>
              </div>
              <div className="stat-item">
                <h3>95%</h3>
                <p>Client Satisfaction</p>
              </div>
              <div className="stat-item">
                <h3>250%</h3>
                <p>Average ROI Increase</p>
              </div>
              <div className="stat-item">
                <h3>24/7</h3>
                <p>Support Available</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container">
            <h2 className="section-title">About Dream Finds Company</h2>
            <div className="about-content">
              <p>
                At Dream Finds Company, we believe every business has a unique story worth telling.
                Since our founding, we've helped hundreds of brands discover their digital potential
                and connect with their ideal customers.
              </p>
              <p>
                Our team of digital marketing experts combines creativity with data-driven strategies
                to deliver measurable results. We don't just run campaigns – we build partnerships
                that drive long-term growth and success.
              </p>
              <p>
                Whether you're a startup looking to make your mark or an established business ready
                to scale, we have the expertise and passion to help you achieve your dreams.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container">
            <h2 className="section-title">Get In Touch</h2>
            <div className="contact-content">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="company">Company Name</label>
                  <input type="text" id="company" name="company" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea id="message" name="message" required></textarea>
                </div>
                <button type="submit" className="submit-button">Send Message</button>
                {formStatus && <p style={{textAlign: 'center', color: '#667eea', fontWeight: 'bold'}}>{formStatus}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2025 Dream Finds Company. All rights reserved.</p>
      </footer>
    </>
  )
}
