import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, Search, CalendarDays } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
    return (
        <div className="min-h-screen bg-[#f7f7f2] text-[#24342d] flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto w-full px-6 md:px-12 py-12 flex-1">
                <div className="max-w-3xl mb-12">
                    <p className="text-xs uppercase tracking-widest text-[#63816e]">
                        About RealEstate
                    </p>
                    <h1 className="font-serif text-4xl md:text-5xl mt-3 text-[#174c3d]">
                        A straightforward way to discover and list properties.
                    </h1>
                    <p className="text-gray-600 leading-7 mt-5">
                        RealEstate connects property seekers and owners on a clean, transparent platform. Browse verified listings, filter by what matters, and schedule property viewings directly.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-14">
                    <div className="bg-white border border-[#e8eae4] rounded-xl p-7">
                        <h2 className="font-serif text-2xl text-[#174c3d]">Our Mission</h2>
                        <p className="text-sm text-gray-600 leading-6 mt-3">
                            To make property discovery and listing management simple, fast, and accessible without clutter or unnecessary friction.
                        </p>
                    </div>
                    <div className="bg-white border border-[#e8eae4] rounded-xl p-7">
                        <h2 className="font-serif text-2xl text-[#174c3d]">Our Vision</h2>
                        <p className="text-sm text-gray-600 leading-6 mt-3">
                            A trusted digital marketplace where buyers, renters, and property owners can connect and coordinate visits with confidence.
                        </p>
                    </div>
                </div>

                <section className="mb-14">
                    <h2 className="font-serif text-3xl text-[#174c3d] mb-6">
                        Why Choose Our Platform
                    </h2>
                    <div className="grid sm:grid-cols-3 gap-6">
                        <div className="bg-white border border-[#e8eae4] rounded-xl p-6">
                            <Search className="text-[#176b55]" size={22} />
                            <h3 className="font-serif text-xl mt-4">Focused Search</h3>
                            <p className="text-sm text-gray-600 mt-2 leading-6">
                                Filter properties by location, type, price range, and area in seconds.
                            </p>
                        </div>
                        <div className="bg-white border border-[#e8eae4] rounded-xl p-6">
                            <CalendarDays className="text-[#176b55]" size={22} />
                            <h3 className="font-serif text-xl mt-4">Easy Scheduling</h3>
                            <p className="text-sm text-gray-600 mt-2 leading-6">
                                Request property visits online and manage upcoming appointments from your dashboard.
                            </p>
                        </div>
                        <div className="bg-white border border-[#e8eae4] rounded-xl p-6">
                            <ShieldCheck className="text-[#176b55]" size={22} />
                            <h3 className="font-serif text-xl mt-4">Owner Control</h3>
                            <p className="text-sm text-gray-600 mt-2 leading-6">
                                List, update, and manage your own properties securely with dedicated account access.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="bg-white border border-[#e8eae4] rounded-xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h2 className="font-serif text-2xl text-[#174c3d]">
                            Ready to get started?
                        </h2>
                        <p className="text-sm text-gray-600 mt-2">
                            Explore available properties or list your own space today.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            to="/properties"
                            className="bg-[#176b55] text-white px-6 py-3 rounded-md text-sm inline-flex items-center gap-2 hover:bg-[#125440]"
                        >
                            Explore Properties
                            <ArrowUpRight size={16} />
                        </Link>
                        <Link
                            to="/add-property"
                            className="border border-[#b9c5bb] px-6 py-3 rounded-md text-sm hover:bg-[#f7f7f2]"
                        >
                            List a Property
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default About;
