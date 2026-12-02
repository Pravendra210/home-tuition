import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    parentName: "",
    studentClass: "Class 7",
    board: "CBSE",
    phone: "",
    message: "",
  });

  const phone = "9548331443";
  const whatsapp = `https://wa.me/91${phone}`;
  const location = "Village Rohta, Gwalior Road, Agra";
  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Rohta+Gwalior+Road+Agra";

  const features = [
    { icon: "📚", title: "All Subjects", color: "#ffe17a" },
    { icon: "🏆", title: "All Boards", color: "#ffda91" },
    { icon: "🏡", title: "Home Visits", color: "#b5ed9b" },
    { icon: "⭐", title: "Free Demo", color: "#ffe17a" },
  ];

  const tutorDetails = [
    { label: "Classes Name", value: "Home Tuition Classes", icon: "🏫" },
    { label: "Subjects Covered", value: "All Subjects (All Boards)", icon: "📚" },
    { label: "Classes Taught", value: "Up to 8th Class (Class 1st – 8th)", icon: "🎓" },
    { label: "Teacher Name", value: "Kartik Rawat", icon: "👨‍🏫" },
    { label: "Qualification", value: "B.Tech", icon: "📜" },
    { label: "Address", value: "Village Rohta, Agra", icon: "📍" },
    { label: "Contact Number", value: "9548331443", icon: "📞" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    const text = `Hello Kartik Sir, I want to book a Free Demo Class for Home Tuition.%0A%0A*Parent Name:* ${formData.parentName}%0A*Student Class:* ${formData.studentClass}%0A*Board:* ${formData.board}%0A*Phone:* ${formData.phone}${
      formData.message ? `%0A*Note:* ${formData.message}` : ""
    }`;
    window.open(`https://wa.me/91${phone}?text=${text}`, "_blank", "noreferrer");
  };

  return (
    <>
      {/* Top contact bar */}
      <div className="topbar">
        <div className="top-info">
          <span>📍</span>
          <span>{location}</span>
        </div>

        <div className="top-info">
          <a href={`tel:${phone}`}>📞 {phone}</a>
          <span>|</span>
          <a href={whatsapp} target="_blank" rel="noreferrer">
            🟢 Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <div className="logo-icon">📚</div>
          <div>
            <div className="logo-name">Home Tuition Classes</div>
            <div className="logo-tagline">Learn · Grow · Succeed</div>
          </div>
        </a>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "show" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#classes" onClick={() => setMenuOpen(false)}>Classes</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Tutor</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="enquire-btn"
          >
            Enquire Now →
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">🎓 Personal Home Tuition</div>

            <h1 className="hero-title">
              Home <span>Tuition</span>
            </h1>

            <div className="class-highlight">
              For Classes <span>1 to 8th</span>
            </div>

            <div className="all-subjects">✦ All Subjects ✦</div>

            <h2 className="hero-tagline">Happy Learning Starts at Home!</h2>

            <div className="tagline-underline"></div>

            <p className="hero-description">
              Give your child the right guidance, personal attention and
              confidence to succeed. Quality education and individual care at
              your doorstep in Village Rohta, Agra!
            </p>

            <div className="feature-row" id="features">
              {features.map((item, index) => (
                <div className="feature" key={index}>
                  <div
                    className="feature-icon"
                    style={{ background: item.color }}
                  >
                    {item.icon}
                  </div>
                  <p>{item.title}</p>
                </div>
              ))}
            </div>

            <div className="hero-buttons">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="primary-btn"
              >
                🟢 Book Free Demo →
              </a>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="secondary-btn"
              >
                📍 View Location
              </a>
            </div>
          </div>

          {/* Student image */}
          <div className="hero-visual">
            <div className="floating-star">✦</div>

            <div className="attention-label">
              Personal Attention
              <br />
              for Better Learning
              <br />
              <span>━━━━━━</span>
            </div>

            <div className="student-frame">
              <img
                src="data:image/webp;base64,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"
                alt="Smiling 12-year-old Indian school boy studying with books at home"
              />
            </div>

            <div className="student-label">
              Class 7 Student
              <small>Learning with Happiness! ❤️</small>
            </div>

            <div className="floating-books">📚</div>
          </div>
        </div>

        <div className="bottom-slogan">
          Because Every Child Deserves
          <br />
          the <span>Best Education...</span> ✨
        </div>
      </section>

      {/* Classes section */}
      <section className="section" id="classes">
        <h2 className="section-title">Learning for Every Class</h2>

        <p className="section-subtitle">
          Strong fundamentals, personal attention and better learning for
          students from Class 1st to Class 8th across all subjects and boards.
        </p>

        <div className="class-cards">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
            <div className="class-card" key={number}>
              <div className="number">{number}</div>
              <h3>Class {number}</h3>
              <p>All Subjects · All Boards</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Tutor Section */}
      <section className="section about-section" id="about">
        <div className="about-container">
          <div className="about-header">
            <span className="about-pill">👨‍🏫 Meet Your Home Tutor</span>
            <h2 className="section-title">Personal Attention, Better Results</h2>
            <p className="section-subtitle">
              Learn comfortably at home with individual guidance, daily
              doubt-solving sessions, and a clear focus on building strong
              academic fundamentals.
            </p>
          </div>

          <div className="tutor-card">
            <div className="tutor-profile-banner">
              <div className="tutor-avatar">👨‍🏫</div>
              <div>
                <div className="tutor-badge-inline">B.Tech Qualified Educator</div>
                <h3>Kartik Rawat</h3>
                <p>Home Tuition Classes · Village Rohta, Agra</p>
              </div>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="primary-btn tutor-cta"
              >
                🟢 Book Free Demo
              </a>
            </div>

            <div className="tutor-details-grid">
              {tutorDetails.map((item, idx) => (
                <div className="tutor-detail-item" key={idx}>
                  <div className="detail-icon">{item.icon}</div>
                  <div>
                    <span className="detail-label">{item.label}</span>
                    <strong className="detail-value">
                      {item.label === "Contact Number" ? (
                        <a href={`tel:${item.value}`}>{item.value}</a>
                      ) : (
                        item.value
                      )}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Free Demo Enquiry Section */}
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <div className="contact-info-side">
            <h2>Give Your Child a Brighter Future!</h2>
            <p>
              Contact us today and book a <strong>Free Demo Class</strong> at
              your home.
            </p>

            <div className="contact-highlights">
              <div className="contact-chip">
                <span>👨‍🏫</span>
                <div>
                  <small>TUTOR</small>
                  <strong>Kartik Rawat (B.Tech)</strong>
                </div>
              </div>

              <div className="contact-chip">
                <span>📍</span>
                <div>
                  <small>ADDRESS</small>
                  <strong>Village Rohta, Agra</strong>
                </div>
              </div>

              <div className="contact-chip">
                <span>📞</span>
                <div>
                  <small>PHONE / WHATSAPP</small>
                  <strong>
                    <a href={`tel:${phone}`}>{phone}</a>
                  </strong>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="primary-btn whatsapp-btn"
              >
                🟢 Direct WhatsApp Chat →
              </a>
              <a href={`tel:${phone}`} className="secondary-btn">
                📞 Call {phone}
              </a>
            </div>
          </div>

          <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
            <h3>Book a Free Demo Class</h3>
            <p>Fill in the details below to send an instant WhatsApp enquiry.</p>

            <label>
              Parent / Student Name
              <input
                type="text"
                name="parentName"
                placeholder="Enter parent or student name"
                value={formData.parentName}
                onChange={handleInputChange}
                required
              />
            </label>

            <div className="form-row">
              <label>
                Select Class (1st – 8th)
                <select
                  name="studentClass"
                  value={formData.studentClass}
                  onChange={handleInputChange}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((cls) => (
                    <option key={cls} value={`Class ${cls}`}>
                      Class {cls}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                School Board
                <select
                  name="board"
                  value={formData.board}
                  onChange={handleInputChange}
                >
                  <option value="CBSE">CBSE</option>
                  <option value="ICSE">ICSE</option>
                  <option value="UP Board">UP Board</option>
                  <option value="Other">Other</option>
                </select>
              </label>
            </div>

            <label>
              Contact Number
              <input
                type="tel"
                name="phone"
                placeholder="Enter your mobile number"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </label>

            <label>
              Subjects / Locality Note (Optional)
              <textarea
                name="message"
                rows="2"
                placeholder="e.g., All subjects, Rohta area, preferred evening timing"
                value={formData.message}
                onChange={handleInputChange}
              />
            </label>

            <button type="submit" className="submit-button">
              🟢 Send Enquiry on WhatsApp →
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © {new Date().getFullYear()} Home Tuition Classes · Kartik Rawat (B.Tech).
        All Rights Reserved.
        <br />
        Village Rohta, Agra · 📞 {phone} · Learn · Grow · Succeed
      </footer>
    </>
  );
}