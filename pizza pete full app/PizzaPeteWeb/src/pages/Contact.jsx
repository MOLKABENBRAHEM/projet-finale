
import React, { useState } from "react";
import "../styles/contact.css";

function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "General question",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
        setSubmitted(false);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        // Interface prête. La connexion à l'envoi réel
        // nécessite une adresse ou une API backend.
        setSubmitted(true);
    };

    return (
        <div className="contact-page">

            <header className="contact-nav">
                <a href="/" className="contact-logo">
                    PIZZA <span>PETE'S</span>
                </a>

                <nav>
                    <a href="/">Home</a>
                    <a href="/menu">Menu</a>
                    <a href="/pizza-craft">Create</a>
                    <a href="/community">Community</a>
                    <a href="/contact" className="current">Contact</a>
                </nav>

                <a href="/menu" className="contact-order">
                    ORDER NOW ↗
                </a>
            </header>

            <main>
                <section className="contact-hero">
                    <div className="contact-hero-content">
                        <span>✦ WE'D LOVE TO HEAR FROM YOU</span>
                        <h1>
                            LET'S TALK<br />
                            <em>PIZZA.</em>
                        </h1>
                        <p>
                            A question, an idea or just want to say hello?
                            Our team is happy to hear from you.
                        </p>
                    </div>
                </section>

                <section className="contact-main">

                    <div className="contact-information">
                        <span className="contact-eyebrow">GET IN TOUCH</span>
                        <h2>
                            WE'RE HERE<br />
                            <span>FOR YOU.</span>
                        </h2>

                        <p>
                            Contact Pizza Pete for questions, suggestions,
                            partnerships or anything you'd like to share.
                        </p>

                        <div className="contact-detail">
                            <span className="contact-icon">✉</span>
                            <div>
                                <h3>EMAIL</h3>
                                <p>Contact email to be configured</p>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <span className="contact-icon">☎</span>
                            <div>
                                <h3>PHONE</h3>
                                <p>Phone number to be configured</p>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <span className="contact-icon">⌖</span>
                            <div>
                                <h3>LOCATION</h3>
                                <p>Pizza Pete — Tunisia</p>
                            </div>
                        </div>

                        <div className="contact-social">
                            <span>FOLLOW OUR WORLD</span>
                            <div>
                                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
                                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook ↗</a>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <span className="contact-eyebrow">SEND US A MESSAGE</span>
                        <h2>DROP US A LINE.</h2>

                        <form onSubmit={handleSubmit}>
                            <div className="contact-input-row">
                                <label>
                                    YOUR NAME
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>

                                <label>
                                    YOUR EMAIL
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="example@email.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>
                            </div>

                            <label>
                                SUBJECT
                                <select
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                >
                                    <option>General question</option>
                                    <option>Order information</option>
                                    <option>Partnership</option>
                                    <option>Feedback</option>
                                    <option>Job application</option>
                                </select>
                            </label>

                            <label>
                                YOUR MESSAGE
                                <textarea
                                    name="message"
                                    rows="6"
                                    placeholder="Write your message here..."
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </label>

                            <button type="submit">
                                SEND MESSAGE <span>↗</span>
                            </button>

                            {submitted && (
                                <p className="contact-success" role="status">
                                    Your message is ready, but sending is not
                                    connected yet. Please connect this form
                                    to your backend to receive messages.
                                </p>
                            )}
                        </form>
                    </div>

                </section>

                <section className="contact-bottom">
                    <span>MADE WITH PASSION</span>
                    <h2>
                        GOOD FOOD.<br />
                        <em>GOOD PEOPLE.</em>
                    </h2>
                    <a href="/menu">DISCOVER OUR MENU ↗</a>
                </section>
            </main>

            <footer className="contact-footer">
                <a href="/" className="contact-logo">
                    PIZZA <span>PETE'S</span>
                </a>
                <p>THANK YOU FOR BEING PART OF OUR STORY.</p>
                <a href="/community">Meet our team ↗</a>
            </footer>

        </div>
    );
}

export default Contact;
