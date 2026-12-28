import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Building2, Menu, X, UserRound, ChevronDown } from "lucide-react";

function Navbar() {
    const navigate = useNavigate();
    const isAiHubEnabled = import.meta.env.VITE_ENABLE_AI_HUB === "true";
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(
        Boolean(localStorage.getItem("token"))
    );

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        setIsLoggedIn(false);
        navigate("/login");
    };

    const linkClass = ({ isActive }) =>
        `text-sm transition-colors ${
            isActive
                ? "text-[#176b55] font-semibold"
                : "text-gray-600 hover:text-[#176b55]"
        }`;

    return (
        <header className="bg-white border-b border-[#e8eae4]">
            <div className="max-w-7xl mx-auto px-6 md:px-12 h-[76px] flex items-center justify-between">

                <Link to="/" className="flex items-center gap-2.5">
                    <div className="bg-[#174c3d] text-white p-2 rounded-lg">
                        <Building2 size={20} />
                    </div>

                    <span className="text-xl font-semibold text-[#24342d]">
                        RealEstate
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <NavLink to="/" end className={linkClass}>
                        Home
                    </NavLink>

                    <NavLink to="/properties" className={linkClass}>
                        Properties
                    </NavLink>
                    <NavLink to="/about" className={linkClass}>
                        About
                    </NavLink>
                    <NavLink to="/contact" className={linkClass}>
                        Contact
                    </NavLink>
                    {isAiHubEnabled && (
                        <NavLink to="/ai-hub" className={linkClass}>
                            AI Hub
                        </NavLink>
                    )}
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <Link
                        to="/add-property"
                        className="border border-[#176b55] text-[#176b55] hover:bg-[#edf5f0] text-sm px-4 py-2 rounded-full transition-colors"
                    >
                        List Property
                    </Link>

                    {isLoggedIn ? (
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setProfileOpen((prev) => !prev)}
                                className="flex items-center gap-1.5 text-sm text-[#24342d] border border-[#e8eae4] px-3.5 py-2 rounded-full hover:bg-[#f7f7f2]"
                            >
                                <UserRound size={16} className="text-[#176b55]" />
                                Account
                                <ChevronDown size={14} />
                            </button>

                            {profileOpen && (
                                <div className="absolute right-0 mt-2 w-44 bg-white border border-[#e8eae4] rounded-lg shadow-md py-1.5 z-50">
                                    <Link
                                        to="/dashboard"
                                        onClick={() => setProfileOpen(false)}
                                        className="block px-4 py-2 text-sm text-[#24342d] hover:bg-[#f7f7f2]"
                                    >
                                        Dashboard
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setProfileOpen(false);
                                            handleLogout();
                                        }}
                                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-[#f7f7f2]"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="text-sm">
                                Sign In
                            </Link>

                            <Link
                                to="/register"
                                className="bg-[#176b55] text-white text-sm px-5 py-2.5 rounded-full"
                            >
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>

                <button
                    type="button"
                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    className="md:hidden p-2 text-[#24342d]"
                >
                    {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>

            </div>

            {mobileMenuOpen && (
                <div className="md:hidden border-t border-[#e8eae4] bg-white px-6 py-4 flex flex-col gap-4">
                    <NavLink
                        to="/"
                        end
                        className={linkClass}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/properties"
                        className={linkClass}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Properties
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={linkClass}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        About
                    </NavLink>
                    <NavLink
                        to="/contact"
                        className={linkClass}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Contact
                    </NavLink>
                    {isAiHubEnabled && (
                        <NavLink
                            to="/ai-hub"
                            className={linkClass}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            AI Hub
                        </NavLink>
                    )}
                    <Link
                        to="/add-property"
                        className="text-sm text-[#176b55] font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        List Property
                    </Link>

                    {isLoggedIn ? (
                        <>
                            <Link
                                to="/dashboard"
                                className="text-sm text-[#24342d]"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Dashboard
                            </Link>

                            <button
                                onClick={() => {
                                    setMobileMenuOpen(false);
                                    handleLogout();
                                }}
                                className="bg-[#176b55] text-white text-sm px-5 py-2.5 rounded-full w-fit"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-sm"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Sign In
                            </Link>

                            <Link
                                to="/register"
                                className="bg-[#176b55] text-white text-sm px-5 py-2.5 rounded-full w-fit"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            )}
        </header>
    );
}

export default Navbar;
