import { Link } from "react-router-dom";
import { useContext } from "react";
import { PropertiesContext } from "../Admin/PropertiesContext";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

  .rg-root * { box-sizing: border-box; margin: 0; padding: 0; }
  .rg-root { font-family: 'DM Sans', sans-serif; color: #0f172a; background: #f8f7f4; overflow-x: hidden; }

  .rg-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 999;
    background: rgba(248,247,244,0.93);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(15,23,42,0.08);
    padding: 16px 60px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .rg-logo { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: #0f172a; text-decoration: none; }
  .rg-logo span { color: #c8963e; }
  .rg-nav-links { display: flex; align-items: center; gap: 32px; }
  .rg-nav-links a { font-size: 14px; font-weight: 500; color: #475569; text-decoration: none; transition: color 0.2s; }
  .rg-nav-links a:hover { color: #0f172a; }
  .rg-btn-outline { padding: 9px 22px; border: 1.5px solid #0f172a; border-radius: 6px; font-size: 13px; font-weight: 600; color: #0f172a; text-decoration: none; transition: all 0.2s; }
  .rg-btn-outline:hover { background: #0f172a; color: #f8f7f4; }
  .rg-btn-gold { padding: 9px 22px; background: #c8963e; border: 1.5px solid #c8963e; border-radius: 6px; font-size: 13px; font-weight: 600; color: #fff; text-decoration: none; transition: all 0.2s; }
  .rg-btn-gold:hover { background: #b07d2f; color: #fff; }

  .rg-trending { background: #fff; border-bottom: 1px solid #e2e8f0; padding: 10px 60px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-top: 57px; }
  .rg-trending-label { font-weight: 600; font-size: 13px; color: #0f172a; white-space: nowrap; }
  .rg-chip { font-size: 12px; padding: 5px 14px; background: #f8f7f4; border: 1px solid #e2e8f0; border-radius: 20px; cursor: pointer; color: #475569; transition: all 0.2s; white-space: nowrap; }
  .rg-chip:hover { background: #0f172a; color: #fff; border-color: #0f172a; }

  .rg-hero { min-height: 92vh; background-image: url('https://images.unsplash.com/photo-1501183638710-841dd1904471?w=1600'); background-size: cover; background-position: center; position: relative; display: flex; align-items: center; }
  .rg-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(10,15,30,0.82), rgba(10,15,30,0.68)); }
  .rg-hero-inner { position: relative; width: 100%; text-align: center; padding: 0 20px; }
  .rg-hero-tag { display: inline-flex; align-items: center; gap: 8px; background: rgba(200,150,62,0.18); border: 1px solid rgba(200,150,62,0.4); color: #e8b86d; padding: 6px 16px; border-radius: 20px; font-size: 12px; font-weight: 600; letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 24px; }
  .rg-hero-title { font-family: 'Playfair Display', serif; font-size: clamp(38px, 6vw, 72px); font-weight: 900; color: #fff; line-height: 1.1; margin-bottom: 16px; }
  .rg-hero-title em { font-style: italic; color: #e8b86d; }
  .rg-hero-sub { font-size: 18px; color: rgba(255,255,255,0.75); margin-bottom: 36px; font-weight: 300; }

  .rg-search-bar { max-width: 720px; margin: 0 auto 24px; background: #fff; border-radius: 16px; padding: 10px; display: flex; gap: 10px; box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
  .rg-search-bar input { flex: 1; border: none; outline: none; font-size: 14px; padding: 10px 14px; border-radius: 10px; background: #f8f7f4; color: #0f172a; font-family: 'DM Sans', sans-serif; }
  .rg-search-bar select { border: none; outline: none; font-size: 14px; padding: 10px 14px; border-radius: 10px; background: #f8f7f4; color: #0f172a; font-family: 'DM Sans', sans-serif; cursor: pointer; }
  .rg-search-btn { padding: 10px 28px; background: #c8963e; color: #fff; border: none; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: 'DM Sans', sans-serif; }
  .rg-search-btn:hover { background: #b07d2f; }

  .rg-chips-row { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-bottom: 48px; }
  .rg-hero-chip { background: rgba(255,255,255,0.15); color: #fff; border: 1px solid rgba(255,255,255,0.25); padding: 8px 18px; border-radius: 20px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; backdrop-filter: blur(6px); }
  .rg-hero-chip:hover { background: #c8963e; border-color: #c8963e; }

  .rg-stats-hero { display: flex; justify-content: center; gap: 60px; flex-wrap: wrap; }
  .rg-stat-hero { text-align: center; }
  .rg-stat-hero .val { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 900; color: #fff; }
  .rg-stat-hero .val span { color: #e8b86d; }
  .rg-stat-hero .lbl { font-size: 13px; color: rgba(255,255,255,0.6); margin-top: 4px; }

  .rg-props-section { padding: 80px 60px; background: #f8f7f4; }
  .rg-section-head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 36px; }
  .rg-section-tag { font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #c8963e; margin-bottom: 8px; }
  .rg-section-title { font-family: 'Playfair Display', serif; font-size: 32px; font-weight: 700; color: #0f172a; }
  .rg-view-all { padding: 10px 22px; border: 1.5px solid #0f172a; border-radius: 8px; font-size: 13px; font-weight: 600; color: #0f172a; text-decoration: none; transition: all 0.2s; background: transparent; }
  .rg-view-all:hover { background: #0f172a; color: #fff; }

  .rg-cards-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  .rg-prop-card { background: #fff; border-radius: 14px; overflow: hidden; box-shadow: 0 2px 12px rgba(15,23,42,0.06); transition: all 0.3s; cursor: pointer; border: 1px solid #e2e8f0; }
  .rg-prop-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(15,23,42,0.12); }
  .rg-prop-img-wrap { position: relative; }
  .rg-prop-img { width: 100%; height: 180px; object-fit: cover; display: block; }
  .rg-prop-badge { position: absolute; top: 10px; left: 10px; font-size: 11px; font-weight: 700; padding: 4px 12px; border-radius: 20px; color: #fff; }
  .rg-badge-verified { background: #22c55e; }
  .rg-badge-hot { background: #ef4444; }
  .rg-badge-premium { background: #f59e0b; }
  .rg-wishlist { position: absolute; top: 10px; right: 10px; background: #fff; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px; box-shadow: 0 2px 8px rgba(0,0,0,0.15); }
  .rg-prop-body { padding: 16px; }
  .rg-prop-title { font-size: 15px; font-weight: 600; color: #0f172a; margin-bottom: 4px; }
  .rg-prop-city { font-size: 12px; color: #94a3b8; margin-bottom: 12px; }
  .rg-prop-price { font-size: 16px; font-weight: 700; color: #c8963e; margin-bottom: 12px; }
  .rg-prop-price span { font-size: 12px; font-weight: 400; color: #94a3b8; }
  .rg-quick-view { width: 100%; padding: 9px; background: #0f172a; color: #fff; border: none; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: 'DM Sans', sans-serif; }
  .rg-quick-view:hover { background: #c8963e; }

  .rg-how { padding: 80px 60px; background: #fff; }
  .rg-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: 48px; }
  .rg-step { background: #f8f7f4; border-radius: 16px; padding: 32px; border: 1px solid #e2e8f0; transition: all 0.3s; }
  .rg-step:hover { border-color: #c8963e; box-shadow: 0 12px 40px rgba(200,150,62,0.1); transform: translateY(-4px); }
  .rg-step-num { font-family: 'Playfair Display', serif; font-size: 44px; font-weight: 900; color: rgba(200,150,62,0.2); line-height: 1; margin-bottom: 12px; }
  .rg-step-icon { font-size: 28px; margin-bottom: 12px; }
  .rg-step h3 { font-size: 17px; font-weight: 600; color: #0f172a; margin-bottom: 8px; }
  .rg-step p { font-size: 13px; color: #64748b; line-height: 1.7; }

  .rg-map-section { padding: 80px 60px; background: #f8f7f4; }
  .rg-map-card { display: grid; grid-template-columns: 1fr 1fr; border-radius: 20px; overflow: hidden; box-shadow: 0 8px 40px rgba(15,23,42,0.1); }
  .rg-map-left { background: #0f172a; padding: 60px 48px; display: flex; flex-direction: column; justify-content: center; }
  .rg-map-left h3 { font-family: 'Playfair Display', serif; font-size: 32px; font-weight: 700; color: #fff; margin-bottom: 14px; }
  .rg-map-left p { font-size: 15px; color: rgba(255,255,255,0.6); line-height: 1.7; margin-bottom: 28px; }
  .rg-map-btn { display: inline-block; padding: 12px 28px; background: #c8963e; color: #fff; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none; transition: all 0.2s; width: fit-content; }
  .rg-map-btn:hover { background: #b07d2f; color: #fff; }
  .rg-map-img { width: 100%; height: 100%; object-fit: cover; min-height: 340px; display: block; }

  .rg-features { background: #0f172a; padding: 80px 60px; }
  .rg-features-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 48px; }
  .rg-feat-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 28px; text-align: center; transition: all 0.3s; }
  .rg-feat-card:hover { background: rgba(200,150,62,0.12); border-color: rgba(200,150,62,0.3); }
  .rg-feat-icon { font-size: 36px; margin-bottom: 14px; }
  .rg-feat-card h6 { font-size: 15px; font-weight: 600; color: #f8f7f4; margin-bottom: 8px; }
  .rg-feat-card p { font-size: 13px; color: rgba(255,255,255,0.45); line-height: 1.6; }

  .rg-roles-section { padding: 80px 60px; background: #f8f7f4; }
  .rg-roles-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 48px; }
  .rg-role-card { border-radius: 20px; padding: 48px 40px; }
  .rg-role-dark { background: #0f172a; }
  .rg-role-gold { background: linear-gradient(135deg, #c8963e, #e8b86d); }
  .rg-role-card h3 { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700; margin-bottom: 12px; }
  .rg-role-dark h3 { color: #fff; }
  .rg-role-gold h3 { color: #fff; }
  .rg-role-card p { font-size: 14px; line-height: 1.7; margin-bottom: 24px; }
  .rg-role-dark p { color: rgba(255,255,255,0.55); }
  .rg-role-gold p { color: rgba(255,255,255,0.85); }
  .rg-role-list { list-style: none; margin-bottom: 32px; }
  .rg-role-list li { font-size: 14px; padding: 6px 0; display: flex; align-items: center; gap: 8px; }
  .rg-role-dark .rg-role-list li { color: rgba(255,255,255,0.75); }
  .rg-role-gold .rg-role-list li { color: rgba(255,255,255,0.9); }
  .rg-role-btn-gold { display: inline-block; padding: 12px 28px; background: #c8963e; color: #fff; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none; transition: all 0.2s; }
  .rg-role-btn-gold:hover { background: #b07d2f; color: #fff; }
  .rg-role-btn-dark { display: inline-block; padding: 12px 28px; background: #0f172a; color: #fff; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none; transition: all 0.2s; }
  .rg-role-btn-dark:hover { background: #1e293b; color: #fff; }

  .rg-cta { text-align: center; padding: 100px 60px; background: #0f172a; }
  .rg-cta-title { font-family: 'Playfair Display', serif; font-size: clamp(32px, 5vw, 56px); font-weight: 900; color: #fff; margin-bottom: 14px; line-height: 1.1; }
  .rg-cta-title em { font-style: italic; color: #e8b86d; }
  .rg-cta p { font-size: 16px; color: rgba(255,255,255,0.55); margin-bottom: 36px; font-weight: 300; }
  .rg-cta-actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
  .rg-cta-primary { padding: 14px 36px; background: #c8963e; color: #fff; border-radius: 8px; font-size: 15px; font-weight: 600; text-decoration: none; transition: all 0.2s; }
  .rg-cta-primary:hover { background: #b07d2f; color: #fff; }
  .rg-cta-secondary { padding: 14px 36px; background: transparent; color: rgba(255,255,255,0.75); border: 1.5px solid rgba(255,255,255,0.2); border-radius: 8px; font-size: 15px; font-weight: 500; text-decoration: none; transition: all 0.2s; }
  .rg-cta-secondary:hover { border-color: #fff; color: #fff; }
`;

function LandingPage() {

    // ── REAL PROPERTIES FROM CONTEXT ──
    const { properties } = useContext(PropertiesContext);

    // ── Sirf Valid properties, max 8 ──
    const featuredProperties = properties
        .filter(p => p.status !== "Fake")
        .slice(0, 8);

    // ── STATIC DATA ──
    const trending = [
        "Islamabad Apartments", "Lahore Villas", "Cheap Rent Rawalpindi",
        "Karachi Flats", "DHA Houses", "Furnished Rooms Islamabad"
    ];

    const navChips = [
        { label: "Buy", icon: "🏠" },
        { label: "Rent", icon: "🔑" },
        { label: "Commercial", icon: "🏢" },
        { label: "Invest", icon: "📈" }
    ];

    const stats = [
        { value: properties.filter(p => p.status !== "Fake").length || "0", suffix: "+", label: "Verified Listings" },
        { value: "30", suffix: "+", label: "Cities" },
        { value: "100", suffix: "%", label: "Verified Properties" },
        { value: "24/7", suffix: "", label: "Support" }
    ];

    const badges = ["Verified", "Hot", "Premium"];

    const steps = [
        { n: "01", icon: "📝", title: "Register & Verify", desc: "Create your account with your CNIC. Our admin team verifies your identity before you can list or rent a property." },
        { n: "02", icon: "🔎", title: "Browse Safe Listings", desc: "Every property is reviewed by our team. Fake or duplicate listings are flagged and removed immediately." },
        { n: "03", icon: "🤝", title: "Rent with Protection", desc: "Sign a digital rental agreement monitored by RentGuard. File complaints anytime if something goes wrong." }
    ];

    const features = [
        { icon: "🛡️", title: "Verified Listings", desc: "Every property manually reviewed. No fake listings make it through." },
        { icon: "📄", title: "Secure Agreements", desc: "Digital rental agreements with full admin oversight and protection." },
        { icon: "🔍", title: "Smart Search", desc: "Find properties by city, type, price range and more — instantly." },
        { icon: "🤝", title: "Trusted Network", desc: "CNIC-verified landlords and tenants only. No anonymous actors." }
    ];

    return (
        <div className="rg-root">
            <style>{styles}</style>

            {/* ── NAVBAR ── */}
            <nav className="rg-nav">
                <a href="#" className="rg-logo">Rent<span>Guard</span></a>
                <div className="rg-nav-links">
                    <a href="#properties">Properties</a>
                    <a href="#how-it-works">How It Works</a>
                    <a href="#features">Features</a>
                    <Link to="/login" className="rg-btn-outline">Login</Link>
                    <Link to="/register" className="rg-btn-gold">Get Started</Link>
                </div>
            </nav>

            {/* ── TRENDING BAR ── */}
            <div className="rg-trending">
                <span className="rg-trending-label">🔥 Trending:</span>
                {trending.map((t, i) => (
                    <span key={i} className="rg-chip">{t}</span>
                ))}
            </div>

            {/* ── HERO ── */}
            <section className="rg-hero">
                <div className="rg-hero-overlay" />
                <div className="rg-hero-inner">
                    <div className="rg-hero-tag">🔐 Pakistan's Rental Safety Platform</div>
                    <h1 className="rg-hero-title">
                        Find Verified Properties<br />in <em>Pakistan</em>
                    </h1>
                    <p className="rg-hero-sub">Search smarter. Rent safer. Invest better.</p>

                    <div className="rg-search-bar">
                        <input placeholder="🔍  Search city, area or property name..." />
                        <select>
                            <option>All Types</option>
                            <option>House</option>
                            <option>Apartment</option>
                            <option>Flat</option>
                            <option>Shop</option>
                            <option>Office</option>
                        </select>
                        <button className="rg-search-btn">Search</button>
                    </div>

                    <div className="rg-chips-row">
                        {navChips.map((c, i) => (
                            <div key={i} className="rg-hero-chip">{c.icon} {c.label}</div>
                        ))}
                    </div>

                    <div className="rg-stats-hero">
                        {stats.map((s, i) => (
                            <div className="rg-stat-hero" key={i}>
                                <div className="val">{s.value}<span>{s.suffix}</span></div>
                                <div className="lbl">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PROPERTIES — REAL DATA FROM DB ── */}
            <section className="rg-props-section" id="properties">
                <div className="rg-section-head">
                    <div>
                        <div className="rg-section-tag">Browse Listings</div>
                        <div className="rg-section-title">Featured Properties</div>
                    </div>
                    <Link to="/properties" className="rg-view-all">View All →</Link>
                </div>

                {featuredProperties.length === 0 ? (
                    <p style={{ color: "#94a3b8", textAlign: "center", padding: "40px" }}>
                        No properties available yet.
                    </p>
                ) : (
                    <div className="rg-cards-grid">
                        {featuredProperties.map((p, i) => {
                            const badge = badges[i % badges.length];
                            const badgeClass = badge === "Hot" ? "rg-badge-hot" : badge === "Premium" ? "rg-badge-premium" : "rg-badge-verified";
                            return (
                                <div className="rg-prop-card" key={p.id}>
                                    <div className="rg-prop-img-wrap">
                                        <img
                                            src={p.img || "https://via.placeholder.com/400x200?text=No+Image"}
                                            className="rg-prop-img"
                                            alt={p.name}
                                        />
                                        <span className={`rg-prop-badge ${badgeClass}`}>{badge}</span>
                                        <span className="rg-wishlist">❤️</span>
                                    </div>
                                    <div className="rg-prop-body">
                                        <div className="rg-prop-title">{p.name}</div>
                                        <div className="rg-prop-city">📍 {p.city}</div>
                                        <div className="rg-prop-price">PKR {p.rent} <span>/ month</span></div>
                                        <button className="rg-quick-view">Quick View</button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* ── HOW IT WORKS ── */}
            <section className="rg-how" id="how-it-works">
                <div className="rg-section-tag">How It Works</div>
                <div className="rg-section-title">Safe renting in three simple steps.</div>
                <div className="rg-steps">
                    {steps.map((s, i) => (
                        <div className="rg-step" key={i}>
                            <div className="rg-step-num">{s.n}</div>
                            <div className="rg-step-icon">{s.icon}</div>
                            <h3>{s.title}</h3>
                            <p>{s.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── MAP ── */}
            <section className="rg-map-section">
                <div className="rg-map-card">
                    <div className="rg-map-left">
                        <h3>🗺️ Explore on Map</h3>
                        <p>Find and browse verified properties visually across Pakistan's major cities.</p>
                        <Link to="/properties" className="rg-map-btn">Explore Properties →</Link>
                    </div>
                    <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200" className="rg-map-img" alt="Map" />
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section className="rg-features" id="features">
                <div className="rg-section-tag" style={{ color: "#c8963e" }}>Why RentGuard</div>
                <div className="rg-section-title" style={{ color: "#f8f7f4" }}>Everything you need to rent safely.</div>
                <div className="rg-features-grid">
                    {features.map((f, i) => (
                        <div className="rg-feat-card" key={i}>
                            <div className="rg-feat-icon">{f.icon}</div>
                            <h6>{f.title}</h6>
                            <p>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── ROLES ── */}
            <section className="rg-roles-section">
                <div className="rg-section-tag">Built For Everyone</div>
                <div className="rg-section-title">Which side are you on?</div>
                <div className="rg-roles-grid">
                    <div className="rg-role-card rg-role-dark">
                        <h3>I'm a Tenant</h3>
                        <p>Looking for a safe, verified place to rent without fear of scams or fraud.</p>
                        <ul className="rg-role-list">
                            {["Browse verified listings only", "CNIC-checked landlords", "File complaints if misled", "Monitored rental agreements"].map((item, i) => (
                                <li key={i}><span style={{ color: "#c8963e" }}>✓</span> {item}</li>
                            ))}
                        </ul>
                        <Link to="/register" className="rg-role-btn-gold">Find Safe Housing →</Link>
                    </div>
                    <div className="rg-role-card rg-role-gold">
                        <h3>I'm a Landlord</h3>
                        <p>List your property and connect with verified, trustworthy tenants easily.</p>
                        <ul className="rg-role-list">
                            {["Get your listings verified", "Reach serious tenants only", "Manage agreements online", "Admin-backed dispute resolution"].map((item, i) => (
                                <li key={i}><span>✓</span> {item}</li>
                            ))}
                        </ul>
                        <Link to="/register" className="rg-role-btn-dark">List Your Property →</Link>
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="rg-cta">
                <h2 className="rg-cta-title">Ready to rent<br /><em>the safe way?</em></h2>
                <p>Join thousands of Pakistanis who trust RentGuard for secure, verified rentals.</p>
                <div className="rg-cta-actions">
                    <Link to="/register" className="rg-cta-primary">Create Free Account →</Link>
                    <Link to="/login" className="rg-cta-secondary">Sign In</Link>
                </div>
            </section>

        </div>
    );
}

export default LandingPage;