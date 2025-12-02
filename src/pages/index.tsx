import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

// Mock config (if needed, or use useDocusaurusContext)
const siteConfig = {
  title: "Al-Ghazali Computer Science",
  tagline: "Interactive Learning for Grade 8 Students"
};

function HomepageHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`hero-banner ${scrolled ? 'scrolled' : ''}`}>
      <div className="hero-background"></div>
      <div className="hero-content">
        <div className="logo-container">
          <img src="/img/logo.webp" alt="Al-Ghazali High School Logo" className="hero-logo" />
        </div>
        <h1 className="hero-title">{siteConfig.title}</h1>
        <p className="hero-subtitle">{siteConfig.tagline}</p>
        <div className="hero-buttons">
          <Link to="/docs/intro" className="btn btn-primary">
            <span>Start Learning</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link to="/about" className="btn btn-secondary">
            Learn More
          </Link>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </header>
  );
}

interface FeatureProps {
  title: string;
  description: string;
  link: string;
  icon: string;
  index: number;
}

function Feature({ title, description, link, icon, index }: FeatureProps) {
  return (
    <Link to={link} className="feature-card" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="feature-icon-wrapper">
        <span className="feature-icon">{icon}</span>
      </div>
      <div className="feature-content">
        <h3 className="feature-title">{title}</h3>
        <p className="feature-description">{description}</p>
        <span className="feature-link">
          Explore lesson
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  const features = [
    {
      title: "Introduction to Computing",
      description: "Discover the fundamentals of computers, hardware, software, and the fascinating history of technology.",
      link: "/docs/lesson-1",
      icon: "📘"
    },
    {
      title: "Microsoft Word Mastery",
      description: "Create professional documents with text formatting, layouts, and essential Word features.",
      link: "/docs/lesson-2",
      icon: "📝"
    },
    {
      title: "Excel Essentials",
      description: "Unlock the power of spreadsheets with formulas, charts, and data management techniques.",
      link: "/docs/lesson-3",
      icon: "📊"
    },
    {
      title: "HTML Web Development",
      description: "Begin your coding journey by building web pages with HTML structure and essential tags.",
      link: "/docs/lesson-4",
      icon: "🌐"
    }
  ];

  return (
    <Layout>
      <HomepageHeader />
      <main className="main-content">
        <section className="features-section">
          <div className="container">
            <div className="section-header">
              <span className="section-badge">Curriculum</span>
              <h2 className="section-title">Your Learning Path</h2>
              <p className="section-subtitle">
                Follow our structured curriculum designed specifically for Grade 8 students
              </p>
            </div>
            <div className="features-grid">
              {features.map((feature, index) => (
                <Feature key={index} {...feature} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="welcome-section">
          <div className="container">
            <div className="welcome-content">
              <div className="welcome-text">
                <h2 className="welcome-title">Why Computer Science Matters</h2>
                <p className="welcome-description">
                  Computer Science isn't just about using computers—it's about understanding how technology shapes our world.
                  Through this course, you'll develop problem-solving skills, unleash your creativity, and gain the knowledge
                  to thrive in our digital future.
                </p>
                <div className="welcome-stats">
                  <div className="stat">
                    <div className="stat-number">4</div>
                    <div className="stat-label">Comprehensive Lessons</div>
                  </div>
                  <div className="stat">
                    <div className="stat-number">100%</div>
                    <div className="stat-label">Interactive Content</div>
                  </div>
                  <div className="stat">
                    <div className="stat-number">∞</div>
                    <div className="stat-label">Learning Possibilities</div>
                  </div>
                </div>
              </div>
              <div className="welcome-visual">
                <div className="visual-circle circle-1"></div>
                <div className="visual-circle circle-2"></div>
                <div className="visual-circle circle-3"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
          line-height: 1.6;
          color: #1a1a1a;
          background: #f8f9fa;
        }

        .layout {
          min-height: 100vh;
        }

        /* Hero Section */
        .hero-banner {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .hero-background {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3), transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(99, 102, 241, 0.3), transparent 50%);
          animation: gradientShift 15s ease infinite;
        }

        @keyframes gradientShift {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }

        .hero-content {
          position: relative;
          text-align: center;
          z-index: 2;
          max-width: 800px;
          padding: 2rem;
          animation: fadeInUp 0.8s ease;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .logo-container {
          margin-bottom: 2rem;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { 
            transform: translateY(0) rotate(0deg); 
          }
          25% {
            transform: translateY(-10px) rotate(-2deg);
          }
          50% { 
            transform: translateY(-15px) rotate(0deg); 
          }
          75% {
            transform: translateY(-10px) rotate(2deg);
          }
        }

        .hero-logo {
          width: 80px;
          height: 80px;
          object-fit: contain;
          filter: drop-shadow(0 15px 35px rgba(0,0,0,0.3));
          animation: logoGlow 2s ease-in-out infinite alternate;
        }

        @keyframes logoGlow {
          from {
            filter: drop-shadow(0 15px 35px rgba(0,0,0,0.3));
          }
          to {
            filter: drop-shadow(0 20px 45px rgba(102, 126, 234, 0.4));
          }
        }

        .hero-title {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 800;
          color: white;
          margin-bottom: 1rem;
          text-shadow: 0 2px 20px rgba(0,0,0,0.2);
          letter-spacing: -0.5px;
        }

        .hero-subtitle {
          font-size: clamp(1rem, 2.5vw, 1.5rem);
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 2.5rem;
          font-weight: 400;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1.1rem;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: none;
          cursor: pointer;
        }

        .btn-primary {
          background: white;
          color: #667eea;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(0,0,0,0.3);
        }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }

        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
          40% { transform: translateX(-50%) translateY(-10px); }
          60% { transform: translateX(-50%) translateY(-5px); }
        }

        .mouse {
          width: 24px;
          height: 38px;
          border: 2px solid rgba(255,255,255,0.6);
          border-radius: 12px;
          position: relative;
        }

        .mouse::before {
          content: '';
          position: absolute;
          top: 8px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 8px;
          background: rgba(255,255,255,0.6);
          border-radius: 2px;
          animation: scroll 1.5s infinite;
        }

        @keyframes scroll {
          0% { opacity: 1; transform: translateX(-50%) translateY(0); }
          100% { opacity: 0; transform: translateX(-50%) translateY(12px); }
        }

        /* Main Content */
        .main-content {
          position: relative;
          z-index: 1;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        /* Features Section */
        .features-section {
          padding: 5rem 0;
          background: #f8f9fa;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 1rem;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: #1a1a1a;
          margin-bottom: 1rem;
        }

        .section-subtitle {
          font-size: 1.25rem;
          color: #666;
          max-width: 600px;
          margin: 0 auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          background: white;
          border-radius: 20px;
          padding: 2rem;
          text-decoration: none;
          color: inherit;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 2px solid transparent;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          animation: fadeIn 0.6s ease backwards;
          position: relative;
          overflow: hidden;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #667eea, #764ba2);
          transform: scaleX(0);
          transition: transform 0.4s ease;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(102, 126, 234, 0.15);
          border-color: #667eea;
        }

        .feature-card:hover::before {
          transform: scaleX(1);
        }

        .feature-icon-wrapper {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #667eea15, #764ba215);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          transition: all 0.4s ease;
        }

        .feature-card:hover .feature-icon-wrapper {
          transform: scale(1.1) rotate(5deg);
          background: linear-gradient(135deg, #667eea25, #764ba225);
        }

        .feature-icon {
          font-size: 2rem;
        }

        .feature-content {
          position: relative;
        }

        .feature-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 0.75rem;
        }

        .feature-description {
          color: #666;
          line-height: 1.7;
          margin-bottom: 1rem;
        }

        .feature-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #667eea;
          font-weight: 600;
          font-size: 0.95rem;
          transition: gap 0.3s ease;
        }

        .feature-card:hover .feature-link {
          gap: 0.75rem;
        }

        /* Welcome Section */
        .welcome-section {
          padding: 5rem 0;
          background: white;
        }

        .welcome-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .welcome-title {
          font-size: clamp(2rem, 4vw, 2.75rem);
          font-weight: 800;
          color: #1a1a1a;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }

        .welcome-description {
          font-size: 1.125rem;
          color: #666;
          line-height: 1.8;
          margin-bottom: 2.5rem;
        }

        .welcome-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .stat {
          text-align: center;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.9rem;
          color: #666;
          font-weight: 500;
        }

        .welcome-visual {
          position: relative;
          height: 400px;
        }

        .visual-circle {
          position: absolute;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          opacity: 0.1;
          animation: pulse 3s ease-in-out infinite;
        }

        .circle-1 {
          width: 300px;
          height: 300px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .circle-2 {
          width: 200px;
          height: 200px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation-delay: 0.5s;
        }

        .circle-3 {
          width: 100px;
          height: 100px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation-delay: 1s;
        }

        @keyframes pulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.1;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.1);
            opacity: 0.2;
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .hero-banner {
            min-height: 90vh;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .welcome-content {
            grid-template-columns: 1fr;
          }

          .welcome-visual {
            height: 300px;
          }

          .welcome-stats {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .section-header {
            margin-bottom: 2.5rem;
          }
        }

        @media (max-width: 480px) {
          .hero-buttons {
            flex-direction: column;
          }

          .btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </Layout>
  );
}