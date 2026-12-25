import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function EditProperty() {
    const { id } = useParams();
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

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const response = await api.get(`/properties/${id}`);
                const property = response.data.property;

                setFormData({
                    title: property.title || "",
                    description: property.description || "",
                    price: property.price ?? "",
                    propertyType: property.propertyType || "",
                    location: property.location || "",
                    area: property.area ?? "",
                    bedrooms: property.bedrooms ?? 0,
                    bathrooms: property.bathrooms ?? 0
                });
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load property details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProperty();
    }, [id]);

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
            setSaving(true);
            setError("");

            await api.put(`/properties/${id}`, {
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
                "Unable to update property."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f7f7f2] flex flex-col">
            <Navbar />

            <main className="max-w-3xl mx-auto w-full px-6 py-12 flex-1">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#176b55] mb-8"
                >
                    <ArrowLeft size={17} />
                    Back to Dashboard
                </button>

                <div className="mb-8">
                    <p className="text-xs uppercase tracking-widest text-[#63816e]">
                        Property management
                    </p>

                    <h1 className="font-serif text-4xl text-[#174c3d] mt-3">
                        Edit Property
                    </h1>

                    <p className="text-gray-500 mt-3 text-sm">
                        Update the information of your property listing.
                    </p>
                </div>

                {loading ? (
                    <div className="bg-white border border-[#e8eae4] rounded-lg p-10 text-center text-gray-500">
                        Loading property details...
                    </div>
                ) : error ? (
                    <div className="bg-white border border-red-200 rounded-lg p-6 text-red-700">
                        {error}
                    </div>
                ) : (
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
                                rows="4"
                                className="w-full border border-gray-200 rounded-md p-3 text-sm"
                                required
                            />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm mb-2">
                                    Price (INR)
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

                        <p className="text-xs text-gray-500">
                            Existing property images will remain unchanged.
                        </p>

                        {error && (
                            <p className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={saving}
                            className="bg-[#176b55] text-white px-7 py-3 rounded-md text-sm disabled:opacity-60"
                        >
                            {saving ? "Saving Changes..." : "Save Changes"}
                        </button>
                    </form>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default EditProperty;
