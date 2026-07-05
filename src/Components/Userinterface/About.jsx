function About() {

    const stats = [
        { value: "5000+", label: "Properties Listed" },
        { value: "30+", label: "Cities Covered" },
        { value: "100%", label: "Verified Listings" },
        { value: "24/7", label: "Support Available" }
    ];

    const features = [
        { icon: "🔍", title: "Smart Search", desc: "Find properties instantly across Pakistan" },
        { icon: "🛡️", title: "Fraud Protection", desc: "We verify every listing manually" },
        { icon: "📄", title: "Legal Safety", desc: "Secure digital rental agreements" },
        { icon: "🤝", title: "Trusted Network", desc: "Verified landlords and tenants" }
    ];

    return (
        <div>

            {/* HERO SECTION */}
            <div className="bg-dark text-white py-5">
                <div className="container text-center">

                    <h1 className="fw-bold">About RentGuard</h1>

                    <p className="text-light mt-2">
                        A secure and trusted rental platform built for Pakistan.
                    </p>

                </div>
            </div>

            {/* MISSION */}
            <div className="container py-5">
                <div className="row align-items-center">

                    <div className="col-md-6">
                        <h2 className="fw-bold">Our Mission</h2>
                        <p className="text-muted">
                            We aim to simplify renting in Pakistan by removing fraud,
                            improving transparency, and connecting tenants and landlords
                            through a secure digital platform.
                        </p>
                    </div>

                    <div className="col-md-6">
                        <img
                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"
                            className="img-fluid rounded shadow"
                        />
                    </div>

                </div>
            </div>

            {/* STATS */}
            <div className="bg-primary text-white py-4">
                <div className="container">
                    <div className="row text-center">

                        {stats.map((s, i) => (
                            <div key={i} className="col-md-3 col-6">
                                <h3 className="fw-bold">{s.value}</h3>
                                <small>{s.label}</small>
                            </div>
                        ))}

                    </div>
                </div>
            </div>

            {/* FEATURES */}
            <div className="container py-5 text-center">

                <h2 className="fw-bold mb-4">Why Choose RentGuard?</h2>

                <div className="row">

                    {features.map((f, i) => (
                        <div key={i} className="col-md-3 mb-3">

                            <div className="card p-3 shadow-sm h-100">

                                <h2>{f.icon}</h2>
                                <h5>{f.title}</h5>
                                <p className="text-muted">{f.desc}</p>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
}

export default About;