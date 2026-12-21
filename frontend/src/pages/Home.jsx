import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Search, MapPin, ArrowUpRight } from "lucide-react";
import Footer from "../components/Footer";

function Home() {
    const navigate = useNavigate();
    const [location, setLocation] = useState("");
    const [propertyType, setPropertyType] = useState("");

    const handleSearch = () => {
        const params = new URLSearchParams();

        if (location.trim()) {
            params.set("location", location.trim());
        }

        if (propertyType) {
            params.set("propertyType", propertyType);
        }

        navigate(`/properties?${params.toString()}`);
    };

    return (
        <div className="min-h-screen bg-[#f7f7f2] text-[#24342d]">

            <Navbar />

            <main>
                <section className="px-6 md:px-14 pt-10 pb-12">
                    <div className="grid lg:grid-cols-2 gap-8 items-center">

                        <div className="py-8 lg:pr-8">
                            <p className="text-xs tracking-[0.2em] uppercase text-[#63816e] font-semibold">
                                A smarter property experience
                            </p>

                            <h1 className="font-serif text-5xl md:text-6xl leading-[1.13] mt-6">
                                Find a place
                                <br />
                                that feels
                                <br />
                                <span className="italic text-[#52806a]">
                                    like home.
                                </span>
                            </h1>

                            <p className="text-gray-600 leading-7 mt-6 max-w-md">
                                Explore homes, compare properties and discover
                                spaces that fit your needs. Your next move
                                starts with the right place.
                            </p>

                            <div className="flex flex-wrap gap-4 mt-8">
                                <Link
                                    to="/properties"
                                    className="bg-[#174c3d] text-white px-6 py-3 rounded-md text-sm flex items-center gap-2 hover:bg-[#22634e]"
                                >
                                    Explore Properties
                                    <ArrowUpRight size={17} />
                                </Link>

                                <Link
                                    to="/register"
                                    className="border border-[#b9c5bb] px-6 py-3 rounded-md text-sm hover:bg-white"
                                >
                                    List Your Property
                                </Link>
                            </div>
                        </div>

                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
                                alt="Modern residential property"
                                className="w-full h-[390px] md:h-[510px] object-cover rounded-2xl"
                            />

                            <div className="absolute bottom-5 left-5 right-5 md:left-auto md:right-5 md:w-64 bg-white p-5 rounded-lg shadow-sm">
                                <p className="text-xs text-gray-500 uppercase tracking-wider">
                                    Your property journey
                                </p>
                                <p className="font-serif text-xl mt-2">
                                    Starts right here.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="px-6 md:px-14 py-8">
                    <div className="bg-white border border-[#e8eae4] rounded-xl p-5 md:p-7">
                        <div className="mb-5">
                            <p className="text-xs uppercase tracking-widest text-[#63816e]">
                                Property search
                            </p>
                            <h2 className="font-serif text-2xl mt-2">
                                What are you looking for?
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-[1fr_1fr_auto] gap-4">
                            <div className="border border-gray-200 rounded-md px-4 py-3 flex items-center gap-3">
                                <MapPin size={19} className="text-[#52806a]" />
                                <input
                                    type="text"
                                    value={location}
                                    onChange={(event) => setLocation(event.target.value)}
                                    placeholder="Enter city or location"
                                    className="w-full outline-none text-sm"
                                />
                            </div>

                            <select
                                value={propertyType}
                                onChange={(event) => setPropertyType(event.target.value)}
                                className="border border-gray-200 rounded-md px-4 py-3 text-sm bg-white"
                            >
                                <option value="">All property types</option>
                                <option value="Apartment">Apartment</option>
                                <option value="House">House</option>
                                <option value="Villa">Villa</option>
                                <option value="Plot">Plot</option>
                                <option value="Commercial">Commercial</option>
                            </select>

                            <button
                                onClick={handleSearch}
                                className="bg-[#176b55] text-white px-7 py-3 rounded-md flex items-center justify-center gap-2 text-sm hover:bg-[#125440]"
                            >
                                <Search size={17} />
                                Search
                            </button>
                        </div>
                    </div>
                </section>

                <section className="px-6 md:px-14 py-16" id="about">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
                        <div>
                            <p className="text-xs uppercase tracking-widest text-[#63816e]">
                                Explore properties
                            </p>
                            <h2 className="font-serif text-3xl md:text-4xl mt-3">
                                Find the space that suits you.
                            </h2>
                        </div>

                        <Link
                            to="/properties"
                            className="text-sm border-b border-[#63816e] pb-2 w-fit"
                        >
                            Browse all properties →
                        </Link>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Link to="/properties" className="group">
                            <div className="overflow-hidden rounded-lg">
                                <img
                                    src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"
                                    alt="Apartment interior"
                                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                                />
                            </div>
                            <p className="text-xs text-[#63816e] uppercase tracking-wider mt-4">
                                Residential
                            </p>
                            <h3 className="font-serif text-2xl mt-1">
                                Apartments
                            </h3>
                        </Link>

                        <Link to="/properties" className="group">
                            <div className="overflow-hidden rounded-lg">
                                <img
                                    src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85"
                                    alt="Modern house exterior"
                                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                                />
                            </div>
                            <p className="text-xs text-[#63816e] uppercase tracking-wider mt-4">
                                Independent living
                            </p>
                            <h3 className="font-serif text-2xl mt-1">
                                Houses & Villas
                            </h3>
                        </Link>

                        <Link to="/properties" className="group">
                            <div className="overflow-hidden rounded-lg">
                                <img
                                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85"
                                    alt="Open land and landscape"
                                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                                />
                            </div>
                            <p className="text-xs text-[#63816e] uppercase tracking-wider mt-4">
                                Land & investment
                            </p>
                            <h3 className="font-serif text-2xl mt-1">
                                Plots
                            </h3>
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Home;
