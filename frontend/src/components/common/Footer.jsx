import logo from "../../assets/logos/logo.png";
import { Link } from "react-router";
import {
    FaInstagram,
    FaLinkedin,
    FaEnvelope,
    FaHeart
} from "react-icons/fa";

import Container from "../ui/Container";

function Footer({ contactEmail, instagramUrl, linkedinUrl }) {

    const linkStyle =
        "text-white/70 hover:text-primary transition-colors duration-200";

    return (
         <footer id="feedback" className="bg-dark text-white">

            <Container className="py-12 md:py-16">

                {/* Brand section */}

                <div className="space-y-3 pb-8">

                    <Link to="/">
                      <img
                       src={logo}
                       alt="Resumee"
                       className="w-36 brightness-0 invert"
                        />
                    </Link>

                    <p className="text-sm text-white/70">
                        Your career starts with a better resume.
                    </p>

                </div>

                <hr className="border-white/30" />

                {/* Footer columns */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 py-10">

                    {/* Column 1 - Product */}

                    <div className="space-y-5">

                        <h3 className="font-heading text-xl font-semibold">
                            Product
                        </h3>

                        <div className="flex flex-col items-start gap-3 text-sm">

                            <Link to="/templates" className={linkStyle}>
                                Create CV
                            </Link>

                            <span className="text-white/50">
                                Update CV
                            </span>

                            <Link to="/templates" className={linkStyle}>
                                Templates
                            </Link>

                            <a href="#how-it-works" className={linkStyle}>
                                How it works
                            </a>

                        </div>

                    </div>

                    {/* Column 2 - Support */}

                    <div className="space-y-5">

                        <h3 className="font-heading text-xl font-semibold">
                            Support
                        </h3>

                        <div className="flex flex-col items-start gap-3 text-sm">

                            {contactEmail ? (
                                <>
                                    <a
                                        href={`mailto:${contactEmail}`}
                                        className={linkStyle}
                                    >
                                        Contact us
                                    </a>

                                    <a
                                        href={`mailto:${contactEmail}?subject=Resumee%20Feedback`}
                                        className={linkStyle}
                                    >
                                        Share feedback
                                    </a>
                                </>
                            ) : (
                                <p className="text-white/50">
                                    Feedback coming soon
                                </p>
                            )}

                            <span className="text-white/50">
                                Privacy policy
                            </span>

                            <span className="text-white/50">
                                Terms of use
                            </span>

                        </div>

                    </div>

                    {/* Column 3 - Connect */}

                    <div className="space-y-5">

                        <h3 className="font-heading text-xl font-semibold">
                            Connect
                        </h3>

                        <div className="flex items-center gap-5 text-xl">

                            {instagramUrl && (
                                <a
                                    href={instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className={linkStyle}
                                >
                                    <FaInstagram />
                                </a>
                            )}

                            {linkedinUrl && (
                                <a
                                    href={linkedinUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className={linkStyle}
                                >
                                    <FaLinkedin />
                                </a>
                            )}

                            {contactEmail && (
                                <a
                                    href={`mailto:${contactEmail}`}
                                    aria-label="Email"
                                    className={linkStyle}
                                >
                                    <FaEnvelope />
                                </a>
                            )}

                        </div>

                        <p className="text-sm text-white/70 leading-relaxed">
                            100% free resume builder.
                            <br />
                            No card. No watermark.
                        </p>

                    </div>

                </div>

                <hr className="border-white/30" />

                {/* Copyright section */}

                <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-sm text-white/60">

                    <p>
                        © {new Date().getFullYear()} Resumee.
                        All rights reserved.
                    </p>

                    <p className="flex items-center gap-2">
                        Made with
                        <FaHeart className="text-primary" />
                        in India
                    </p>

                </div>

            </Container>

        </footer>
    )
}

export default Footer