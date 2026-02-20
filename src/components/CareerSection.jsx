import React from 'react'
import './CareerSection.scss'

/**
 * CareerSection – Two-column hero:
 *   Left  → stats cards + headline CTA
 *   Right → video panel
 */
function CareerSection() {
    return (
        <section className="career">
            {/* ── LEFT COLUMN ─────────────────────────────── */}

            
                {/* everything inside here */}
                <div className="career__left">

                    {/* Stats row */}
                    <div className="career__stats">
                        <div className="career__stat-card">
                            <div className="career__stat-header">
                                <span className="career__yt-icon">▶</span>
                                <h2>600k</h2>
                            </div>

                            <p className="career__stat-desc">Be part of a vibrant learning ecosystem.</p>
                        </div>

                        <div className="career__stat-card">
                            <div className="career__stat-header">
                                <span className="career__star-icon">★</span>
                                <h2>01 Million</h2>
                            </div>

                            <p className="career__stat-desc">Join a large and growing community of coders.</p>
                        </div>
                    </div>

                    {/* Headline CTA */}
                    <div className="career__cta">
                        <h1>
                            <span className="career__cta-line">
                                UNLOCK
                                <span className="career__avatars">
                                    <img src="https://i.pravatar.cc/32?img=1" alt="user" />
                                    <img src="https://i.pravatar.cc/32?img=2" alt="user" />
                                    <img src="https://i.pravatar.cc/32?img=3" alt="user" />
                                </span>
                            </span>
                            <span className="career__cta-line">
                                YOUR
                                <button className="career__arrow-btn">→</button>
                            </span>
                            FIRST JOB AND<br />INTERNSHIP WITH<br />US!
                        </h1>
                    </div>
                </div>

                {/* ── RIGHT COLUMN – VIDEO PANEL ───────────────── */}
                <div className="career__right">
                    <div className="career__video-panel">
                        {/* Top badges */}
                        <div className="career__video-top">
                            <button className="career__start-btn">Start<br />Learning</button>
                            <div className="career__brand-tag">
                                <span>Stevia</span>
                                <span>Pleasa</span>
                            </div>
                        </div>

                        {/* Video placeholder – swap src for a real video */}
                        <video
                            className="career__video"
                            autoPlay
                            muted
                            loop
                            playsInline
                            src="https://dfdx9u0psdezh.cloudfront.net/home/hero/herosection.webm"
                        />

                        {/* Bottom CTA */}
                        <div className="career__video-bottom">
                            <button className="career__contact-btn">Get in touch →</button>
                        </div>
                    </div>
                </div>
            

        </section>
    )
}

export default CareerSection
