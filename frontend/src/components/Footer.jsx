import { Link } from "react-router-dom";
import { Building2, Mail, MapPin } from "lucide-react";

function Footer() {
    return (
        <footer className="bg-[#17372d] text-white mt-16">
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    <div>
                        <div className="flex items-center gap-2">
                            <Building2 size={22} />
                            <h2 className="text-xl font-semibold">
                                RealEstate
                            </h2>
                        </div>

                        <p className="text-sm text-gray-300 leading-6 mt-5 max-w-xs">
                            Discover properties, explore new opportunities
                            and find a place that suits your requirements.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-5">Quick Links</h3>
                        <div className="flex flex-col gap-3 text-sm text-gray-300">
                            <Link to="/">Home</Link>
                            <Link to="/properties">Properties</Link>
                            <Link to="/login">Sign In</Link>
                            <Link to="/register">Create Account</Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-5">Property Types</h3>
                        <div className="flex flex-col gap-3 text-sm text-gray-300">
                            <Link to="/properties?propertyType=Apartment">Apartments</Link>
                            <Link to="/properties?propertyType=House">Houses</Link>
                            <Link to="/properties?propertyType=Villa">Villas</Link>
                            <Link to="/properties?propertyType=Commercial">Commercial</Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-5">Contact</h3>
                        <div className="flex flex-col gap-4 text-sm text-gray-300">
                            <p className="flex items-center gap-3">
                                <Mail size={17} />
                                Contact through our platform
                            </p>
                            <p className="flex items-center gap-3">
                                <MapPin size={17} />
                                India
                            </p>
                        </div>
                    </div>

                </div>

                <div className="border-t border-white/20 mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-xs text-gray-400">
                    <p>© 2026 RealEstate. All rights reserved.</p>
                    <p>Built for better property discovery.</p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
