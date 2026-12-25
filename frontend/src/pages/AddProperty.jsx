
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, X, ImagePlus } from "lucide-react";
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

    const [selectedImages, setSelectedImages] = useState([]);
    const [createdPropertyId, setCreatedPropertyId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleImageChange = (event) => {
        const files = Array.from(event.target.files || []);

        if (files.length > 4) {
            setError("You can upload a maximum of 4 images.");
            event.target.value = "";
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        const invalidFile = files.find(
            (file) =>
                !allowedTypes.includes(file.type) ||
                file.size > 5 * 1024 * 1024
        );

        if (invalidFile) {
            setError(
                "Only JPG, PNG and WEBP images up to 5 MB each are allowed."
            );
            event.target.value = "";
            return;
        }

        setError("");
        setSelectedImages(files);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setLoading(true);
            setError("");

            let propertyId = createdPropertyId;

            if (!propertyId) {
                const response = await api.post("/properties", {
                    ...formData,
                    price: Number(formData.price),
                    area: Number(formData.area),
                    bedrooms: Number(formData.bedrooms || 0),
                    bathrooms: Number(formData.bathrooms || 0)
                });

                propertyId = response.data.property?._id;

                if (!propertyId) {
                    throw new Error(
                        "Property was created but its ID was not returned."
                    );
                }

                setCreatedPropertyId(propertyId);
            }

            if (selectedImages.length > 0) {
                const imageData = new FormData();

                selectedImages.forEach((image) => {
                    imageData.append("images", image);
                });

                await api.post(
                    `/properties/${propertyId}/images`,
                    imageData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data"
                        }
                    }
                );
            }

            navigate("/dashboard");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Unable to publish property."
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
                        Enter your property details and upload its images.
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
                            disabled={Boolean(createdPropertyId)}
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
                            disabled={Boolean(createdPropertyId)}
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
                                disabled={Boolean(createdPropertyId)}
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
                                disabled={Boolean(createdPropertyId)}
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
                                disabled={Boolean(createdPropertyId)}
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
                                disabled={Boolean(createdPropertyId)}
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
                                disabled={Boolean(createdPropertyId)}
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
                                disabled={Boolean(createdPropertyId)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm mb-3">
                            Property Images
                        </label>

                        <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#cbd8ce] rounded-lg p-8 cursor-pointer hover:bg-[#f7faf7] transition-colors">
                            <ImagePlus
                                size={32}
                                className="text-[#176b55]"
                            />

                            <span className="text-sm font-medium text-[#174c3d]">
                                Choose property images
                            </span>

                            <span className="text-xs text-gray-500">
                                JPG, PNG or WEBP · Maximum 4 images · 5 MB each
                            </span>

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                onChange={handleImageChange}
                                className="hidden"
                                disabled={loading}
                            />
                        </label>

                        {selectedImages.length > 0 && (
                            <div className="mt-4 space-y-2">
                                {selectedImages.map((image, index) => (
                                    <div
                                        key={`${image.name}-${index}`}
                                        className="flex items-center justify-between bg-[#f7f7f2] rounded-md p-3"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <Upload
                                                size={17}
                                                className="text-[#176b55] shrink-0"
                                            />

                                            <span className="text-sm text-gray-700 truncate">
                                                {image.name}
                                            </span>
                                        </div>

                                        <span className="text-xs text-gray-500 shrink-0">
                                            {(image.size / 1024 / 1024).toFixed(2)} MB
                                        </span>
                                    </div>
                                ))}

                                <p className="text-xs text-gray-500">
                                    {selectedImages.length} of 4 images selected
                                </p>
                            </div>
                        )}
                    </div>

                    {createdPropertyId && (
                        <p className="text-sm text-[#176b55] bg-[#edf5ef] p-3 rounded-md">
                            Property created successfully. Upload your selected images to finish publishing.
                        </p>
                    )}

                    {error && (
                        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-[#176b55] text-white px-7 py-3 rounded-md text-sm flex items-center gap-2 disabled:opacity-60"
                    >
                        {loading ? (
                            "Publishing..."
                        ) : createdPropertyId ? (
                            "Retry Image Upload"
                        ) : (
                            "Publish Property"
                        )}
                    </button>
                </form>
            </main>

            <Footer />
        </div>
    );
}

export default AddProperty;
