import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Building2 } from "lucide-react";

function Navbar() {
    const navigate = useNavigate();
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

                    <NavLink to="/ai-hub" className={linkClass}>
                        AI Hub
                    </NavLink>

                    <NavLink to="/about" className={linkClass}>
                        About
                    </NavLink>

                    <NavLink to="/contact" className={linkClass}>
                        Contact
                    </NavLink>
                </nav>

                <div className="flex items-center gap-4">
                    {isLoggedIn ? (
                        <>
                            <Link
                                to="/dashboard"
                                className="text-sm text-[#24342d]"
                            >
                                Dashboard
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="bg-[#176b55] text-white text-sm px-5 py-2.5 rounded-full"
                            >
                                Logout
                            </button>
                        </>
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

            </div>
        </header>
    );
}

export default Navbar;
