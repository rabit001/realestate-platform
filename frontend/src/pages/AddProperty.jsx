
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function AddProperty() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        price: "",
        propertyType: "",
        location: "",
        area: "",
        bedrooms: "",
        bathrooms: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setLoading(true);
            setError("");

            await api.post("/properties", {
                ...formData,
                price: Number(formData.price),
                area: Number(formData.area),
                bedrooms: Number(formData.bedrooms || 0),
                bathrooms: Number(formData.bathrooms || 0)
            });

            navigate("/dashboard");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to add property."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f7f7f2]">
            <Navbar />

            <main className="max-w-3xl mx-auto px-6 py-12">
                <div className="mb-8">
                    <p className="text-xs uppercase tracking-widest text-[#63816e]">
                        Property listing
                    </p>

                    <h1 className="font-serif text-4xl text-[#174c3d] mt-3">
                        Add Your Property
                    </h1>

                    <p className="text-gray-500 mt-3 text-sm">
                        Enter the details of your property below.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-[#e8eae4] rounded-lg p-6 md:p-8 space-y-5"
                >
                    <div>
                        <label className="block text-sm mb-2">
                            Property Title
                        </label>

                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter property title"
                            className="w-full border border-gray-200 rounded-md p-3 text-sm"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-2">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe your property"
                            rows="4"
                            className="w-full border border-gray-200 rounded-md p-3 text-sm"
                            required
                        />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm mb-2">
                                Price (₹)
                            </label>

                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                min="0"
                                className="w-full border border-gray-200 rounded-md p-3 text-sm"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-2">
                                Property Type
                            </label>

                            <select
                                name="propertyType"
                                value={formData.propertyType}
                                onChange={handleChange}
                                className="w-full border border-gray-200 rounded-md p-3 text-sm bg-white"
                                required
                            >
                                <option value="">Select type</option>
                                <option value="Apartment">Apartment</option>
                                <option value="House">House</option>
                                <option value="Villa">Villa</option>
                                <option value="Plot">Plot</option>
                                <option value="Commercial">Commercial</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm mb-2">
                                Location
                            </label>

                            <input
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="City or area"
                                className="w-full border border-gray-200 rounded-md p-3 text-sm"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-2">
                                Area (sq. ft.)
                            </label>

                            <input
                                type="number"
                                name="area"
                                value={formData.area}
                                onChange={handleChange}
                                min="1"
                                className="w-full border border-gray-200 rounded-md p-3 text-sm"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-2">
                                Bedrooms
                            </label>

                            <input
                                type="number"
                                name="bedrooms"
                                value={formData.bedrooms}
                                onChange={handleChange}
                                min="0"
                                className="w-full border border-gray-200 rounded-md p-3 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-2">
                                Bathrooms
                            </label>

                            <input
                                type="number"
                                name="bathrooms"
                                value={formData.bathrooms}
                                onChange={handleChange}
                                min="0"
                                className="w-full border border-gray-200 rounded-md p-3 text-sm"
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="text-sm text-red-600">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-[#176b55] text-white px-7 py-3 rounded-md text-sm disabled:opacity-60"
                    >
                        {loading ? "Submitting..." : "Publish Property"}
                    </button>
                </form>
            </main>

            <Footer />
        </div>
    );
}

export default AddProperty;
