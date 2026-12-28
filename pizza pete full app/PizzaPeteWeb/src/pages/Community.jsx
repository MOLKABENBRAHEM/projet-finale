
import React from "react";
import "../styles/community.css";

function Community() {
    return (
        <div className="community-page">

            <header className="community-nav">
                <a href="/" className="community-logo">
                    PIZZA <span>PETE'S</span>
                </a>

                <nav>
                    <a href="/">Home</a>
                    <a href="/menu">Menu</a>
                    <a href="/pizza-craft">Create</a>
                    <a href="/community" className="current">Community</a>
                    <a href="/contact">Contact</a>
                </nav>

                <a href="/menu" className="community-order">
                    ORDER NOW ↗
                </a>
            </header>

            <main>
                <section className="community-hero">
                    <video autoPlay muted loop playsInline className="community-video">
                        <source src="/videos/team-hero.mp4" type="video/mp4" />
                    </video>

                    <div className="community-overlay"></div>

                    <div className="community-hero-content">
                        <span className="community-label">
                            ✦ MORE THAN A PIZZERIA
                        </span>

                        <h1>
                            ONE TEAM.<br />
                            <span>ONE PASSION.</span>
                        </h1>

                        <p>
                            Behind every delicious pizza, there is a team
                            of passionate people creating unforgettable moments.
                        </p>

                        <a href="#our-team" className="community-button">
                            MEET OUR TEAM ↓
                        </a>
                    </div>

                    <div className="community-hero-bottom">
                        <span>FRESH IDEAS</span>
                        <span>REAL PEOPLE</span>
                        <span>ONE BIG FAMILY</span>
                    </div>
                </section>

                <section className="community-intro">
                    <span className="community-label">WELCOME TO OUR WORLD</span>

                    <h2>
                        NOT JUST PIZZA.<br />
                        <span>IT'S PEOPLE.</span>
                    </h2>

                    <p>
                        Pizza Pete is built around people, creativity and
                        a shared love for great food. Every member of our
                        team brings something special to the table.
                    </p>
                </section>

                <section className="community-team" id="our-team">
                    <div className="community-section-heading">
                        <div>
                            <span className="community-label">THE PEOPLE BEHIND THE MAGIC</span>
                            <h2>MEET OUR <span>TEAM.</span></h2>
                        </div>

                        <p>
                            Different talents, one common passion:
                            making every Pizza Pete experience special.
                        </p>
                    </div>

                    <div className="team-grid">
                        <article className="team-card">
                            <div className="team-image team-image-one">
                                <span>01</span>
                            </div>
                            <div className="team-card-info">
                                <h3>OUR PIZZA CHEFS</h3>
                                <p>Crafting every pizza with passion.</p>
                            </div>
                        </article>

                        <article className="team-card">
                            <div className="team-image team-image-two">
                                <span>02</span>
                            </div>
                            <div className="team-card-info">
                                <h3>OUR SERVICE TEAM</h3>
                                <p>Making every visit unforgettable.</p>
                            </div>
                        </article>

                        <article className="team-card">
                            <div className="team-image team-image-three">
                                <span>03</span>
                            </div>
                            <div className="team-card-info">
                                <h3>OUR DELIVERY TEAM</h3>
                                <p>Bringing happiness to your door.</p>
                            </div>
                        </article>
                    </div>
                </section>

                <section className="community-behind">
                    <div className="behind-video">
                        <video autoPlay muted loop playsInline>
                            <source src="/videos/kitchen-team.mp4" type="video/mp4" />
                        </video>
                    </div>

                    <div className="behind-content">
                        <span className="community-label">BEHIND THE SCENES</span>
                        <h2>
                            THE MAGIC<br />
                            <span>HAPPENS TOGETHER.</span>
                        </h2>
                        <p>
                            From preparing fresh ingredients to serving
                            our customers, teamwork is at the heart of
                            everything we do.
                        </p>
                        <a href="/contact" className="community-button">
                            SAY HELLO ↗
                        </a>
                    </div>
                </section>

                <section className="community-values">
                    <span className="community-label">WHAT BRINGS US TOGETHER</span>
                    <h2>OUR <span>SPIRIT.</span></h2>

                    <div className="values-grid">
                        <article>
                            <span>✦</span>
                            <h3>PASSION</h3>
                            <p>We put our heart into every detail.</p>
                        </article>

                        <article>
                            <span>♡</span>
                            <h3>TEAMWORK</h3>
                            <p>We grow, create and succeed together.</p>
                        </article>

                        <article>
                            <span>✧</span>
                            <h3>QUALITY</h3>
                            <p>Fresh ingredients and genuine care.</p>
                        </article>
                    </div>
                </section>

                <section className="community-join">
                    <video autoPlay muted loop playsInline>
                        <source src="/videos/team-moments.mp4" type="video/mp4" />
                    </video>

                    <div className="join-overlay"></div>

                    <div className="join-content">
                        <span className="community-label">BECOME PART OF OUR STORY</span>
                        <h2>
                            WANT TO JOIN<br />
                            <span>OUR FAMILY?</span>
                        </h2>
                        <p>
                            We are always happy to meet passionate people.
                        </p>
                        <a href="/contact" className="community-button">
                            CONTACT US ↗
                        </a>
                    </div>
                </section>
            </main>

            <footer className="community-footer">
                <a href="/" className="community-logo">
                    PIZZA <span>PETE'S</span>
                </a>
                <p>MADE WITH PASSION. SHARED WITH LOVE.</p>
                <a href="/contact">Contact us ↗</a>
            </footer>

        </div>
    );
}

export default Community;
