import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";

const HomePage = () => {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [contactForm, setContactForm] = useState({ name: "", email: "", mobile: "", city: "" });
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);


  // Fetch Projects
  const fetchProjects = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/projects-json`);
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch Clients
  const fetchClients = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/clients-json`);
      setClients(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchClients();
  }, []);

  // Contact Form Submit
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/user/contact`, contactForm);
      alert(res.data.message);
      setContactForm({ name: "", email: "", mobile: "", city: "" });
    } catch (err) {
      alert(err.response?.data.message || "Error submitting form");
    }
  };

  // Newsletter Submit
  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/user/subscribe`, { email: newsletterEmail });
      alert(res.data.message);
      setNewsletterSubscribed(true);
setNewsletterEmail(""); // input clear karne ke liye

    } catch (err) {
      alert(err.response?.data.message || "Error subscribing");
    }
  };

  return (
    <>
    <Header />

    <div>

        {/* Hero Section */}
<section
  className="position-relative text-white d-flex align-items-center"
  style={{
    height: "400px",
    backgroundImage: `url(${process.env.REACT_APP_API_URL}/download/hero-image.jpg)`, // apni image yahan
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Overlay */}
  <div
    className="position-absolute w-100 h-100"
    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
  ></div>

  {/* Content */}
  <div className="container position-relative text-center">
    <h1 className="display-4 fw-bold">Professional Consulting Services</h1>
    <p className="lead mt-3">
      Get expert guidance and solutions for your business growth. Our team ensures top-notch consulting tailored to your needs.
    </p>
    <button className="btn btn-warning mt-3">Get a Free Consultation</button>
  </div>
</section>

      {/* Projects Section */}
      <section className="container py-5">
        <h2 className="text-center mb-4">Projects</h2>
        <div className="row text-center">
          {projects.map((p) => (
            <div key={p._id} className="col-md-3 mb-4">
              <div style={{
                  minHeight: "200px",
                  display: "flex",
                  backgroundImage: `url(${process.env.REACT_APP_API_URL}/download/${p.img})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  backgroundSize: "contain",
                }}>
              </div>
              <h4>{p.name}</h4>
              <p>{p.desc}</p>
              <button class="btn btn-success">Read More</button>
            </div>
          ))}
        </div>
      </section>

      {/* Clients Section */}
      {/* Clients Section */}
<section className="py-5" style={{ background: "#e6f2ff" }}> {/* Full width light blue */}
  <div className="container">
    <h2 className="text-center mb-4">Clients</h2>
    <div className="row justify-content-center">
      {clients.map((c) => (
        <div key={c._id} className="col-md-3 col-sm-6 mb-4">
          <div className="card shadow-sm h-100 text-center p-3" style={{ borderRadius: "10px", background: "#ffffff" }}>
            {/* Circular Image */}
            <div
              className="mx-auto mb-3"
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                backgroundImage: `url(${process.env.REACT_APP_API_URL}/download/${c.img})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
            ></div>

            <div className="card-body">
              <h5 className="card-title">{c.name}</h5>
              <p className="text-muted mb-1">{c.designation}</p>
              <p className="card-text">{c.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Contact Form with Left Image */}
<section className="py-5" style={{ background: "#f7f7f7" }}>
  <div className="container">
    <div className="row align-items-center">
      {/* LEFT SIDE IMAGE */}
      {projects[0] && (
        <div className="col-md-7 mb-3">
          <div
            style={{
              backgroundImage: `url(${process.env.REACT_APP_API_URL}/download/${projects[0].img})`,
              height: "400px",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "10px",
            }}
          ></div>
        </div>
      )}

      {/* RIGHT SIDE FORM */}
      <div className="col-md-5">
        <div className="card shadow p-4" style={{ borderRadius: "12px", background: "#1a3c6b", color: "white" }}>
          <h3 className="text-center mb-4">Get a Free Consultation</h3>
          <form onSubmit={handleContactSubmit}>
            <input type="text" placeholder="Full Name" className="form-control mb-2" required
                   value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })}/>
            <input type="email" placeholder="Email" className="form-control mb-2" required
                   value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })}/>
            <input type="text" placeholder="Mobile" className="form-control mb-2" required
                   value={contactForm.mobile} onChange={e => setContactForm({ ...contactForm, mobile: e.target.value })}/>
            <input type="text" placeholder="City" className="form-control mb-2" required
                   value={contactForm.city} onChange={e => setContactForm({ ...contactForm, city: e.target.value })}/>
            <button className="btn btn-warning w-100" type="submit">Get Quick Quote</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Newsletter Section */}
<section style={{ background: "#1e7bff", padding: "22px 0" }}>
  <div className="container">
    <div className="row align-items-center">
      
      {/* LEFT NAV LINKS */}
      <div className="col-md-6">
        <ul className="nav justify-content-start" style={{ gap: "30px" }}>
          <li className="nav-item"><a className="nav-link text-white p-0" href="/">Home</a></li>
          <li className="nav-item"><a className="nav-link text-white p-0" href="/services">Services</a></li>
          <li className="nav-item"><a className="nav-link text-white p-0" href="/projects">Projects</a></li>
          <li className="nav-item"><a className="nav-link text-white p-0" href="/testimonials">Testimonials</a></li>
          <li className="nav-item"><a className="nav-link text-white p-0" href="/contact">Contact</a></li>
        </ul>
      </div>

      {/* RIGHT SUBSCRIBE FORM */}
      <div className="col-md-6 d-flex justify-content-end">
        <form 
          className="d-flex" 
          style={{ gap: 0 }}
          onSubmit={handleNewsletterSubmit}
        >
          <span className="text-white me-3 mt-1">Subscribe Us</span>

          <input 
            type="email" 
            name="email" 
            className="form-control"
            placeholder={newsletterSubscribed ? "Subscribed" : "Enter Email Address"}
            value={newsletterEmail}
            onChange={e => setNewsletterEmail(e.target.value)}
            required={!newsletterSubscribed}
            disabled={newsletterSubscribed}
            style={{
              borderRadius: "6px 0 0 6px",
              width: "260px",
              border: "2px solid white",
            }}
          />

          <button 
            className="btn btn-light"
            type="submit"
            disabled={newsletterSubscribed}
            style={{ borderRadius: "0 6px 6px 0" }}
          >
            Subscribe
          </button>
        </form>
      </div>

    </div>
  </div>
</section>

    </div>

    <Footer />
    </>
    
  );
};

export default HomePage;
