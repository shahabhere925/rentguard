import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-dark text-white py-4 mt-5">
            <div className="container">

                <div className="row text-center">

                    {/* BRAND */}
                    <div className="col-md-4 mb-3">
                        <h5 className="fw-bold">RentGuard</h5>
                        <p className="text-white-50">
                            Pakistan's Most Trusted Rental Platform
                        </p>
                    </div>

                    {/* LINKS */}
                    <div className="col-md-4 mb-3">
                        <h5 className="fw-bold">Quick Links</h5>

                        <p>
                            <Link to="/" className="text-white text-decoration-none">
                                🏠 Home
                            </Link>
                        </p>

                        <p>
                            <Link to="/register" className="text-white text-decoration-none">
                                📝 Register
                            </Link>
                        </p>

                        <p>
                            <Link to="/login" className="text-white text-decoration-none">
                                🔑 Login
                            </Link>
                        </p>
                    </div>

                    {/* CONTACT */}
                    <div className="col-md-4 mb-3">
                        <h5 className="fw-bold">Contact Us</h5>

                        <p className="text-white-50">📧 info@rentguard.pk</p>
                        <p className="text-white-50">📞 0300-1234567</p>
                        <p className="text-white-50">📍 Rawalpindi, Pakistan</p>
                    </div>

                </div>

                <hr className="border-secondary" />

                <p className="text-center text-white-50 small mb-0">
                    © 2026 RentGuard. All rights reserved.
                </p>

            </div>
        </footer>
    );
}

export default Footer;