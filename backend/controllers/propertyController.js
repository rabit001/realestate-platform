const mongoose = require("mongoose");
const Property = require("../models/Property");
const imagekit = require("../config/imagekit");
const createProperty = async (req, res) => {
    try {
        const {
            title,
            description,
            price,
            propertyType,
            location,
            area,
            bedrooms,
            bathrooms
        } = req.body;

        if (
            !title ||
            !description ||
            price === undefined ||
            !propertyType ||
            !location ||
            area === undefined
        ) {
            return res.status(400).json({
                message: "Please provide all required property details"
            });
        }

        const allowedTypes = ["Apartment", "House", "Villa", "Plot", "Commercial"];
        if (!allowedTypes.includes(propertyType)) {
            return res.status(400).json({
                message: "Invalid property type"
            });
        }

        if (!Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                message: "Price must be a valid non-negative number"
            });
        }

        if (!Number.isFinite(Number(area)) || Number(area) < 0) {
            return res.status(400).json({
                message: "Area must be a valid non-negative number"
            });
        }

        const property = await Property.create({
            title,
            description,
            price,
            propertyType,
            location,
            area,
            bedrooms,
            bathrooms,
            owner: req.user._id
        });

        res.status(201).json({
            message: "Property created successfully",
            property
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create property"
        });
    }
};
const getAllProperties = async (req, res) => {
    try {
        const properties = await Property.find()
            .populate("owner", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: properties.length,
            properties
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch properties"
        });
    }
};

const getPropertyById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid property ID"
            });
        }

        const property = await Property.findById(req.params.id)
            .populate("owner", "name email");

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        res.status(200).json({
            property
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid property ID"
        });
    }
};
const updateProperty = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid property ID"
            });
        }

        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        if (property.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to update this property"
            });
        }

        const allowedTypes = ["Apartment", "House", "Villa", "Plot", "Commercial"];
        if (req.body.propertyType !== undefined && !allowedTypes.includes(req.body.propertyType)) {
            return res.status(400).json({
                message: "Invalid property type"
            });
        }

        if (req.body.price !== undefined && (!Number.isFinite(Number(req.body.price)) || Number(req.body.price) < 0)) {
            return res.status(400).json({
                message: "Price must be a valid non-negative number"
            });
        }

        if (req.body.area !== undefined && (!Number.isFinite(Number(req.body.area)) || Number(req.body.area) < 0)) {
            return res.status(400).json({
                message: "Area must be a valid non-negative number"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "price",
            "propertyType",
            "location",
            "area",
            "bedrooms",
            "bathrooms"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                property[field] = req.body[field];
            }
        });

        await property.save();

        res.status(200).json({
            message: "Property updated successfully",
            property
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to update property"
        });
    }
};
const deleteProperty = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid property ID"
            });
        }

        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        if (property.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to delete this property"
            });
        }

        await property.deleteOne();

        res.status(200).json({
            message: "Property deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to delete property"
        });
    }
};
const uploadPropertyImages = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid property ID"
            });
        }

        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        if (property.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to upload images for this property"
            });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                message: "Please select at least one image"
            });
        }

        if (property.images.length + req.files.length > 4) {
            return res.status(400).json({
                message: "A property can have a maximum of 4 images"
            });
        }

        const uploadedImages = await Promise.all(
            req.files.map(async (file) => {
                const response = await imagekit.files.upload({
                    file: file.buffer.toString("base64"),
                    fileName: `${Date.now()}-${file.originalname}`,
                    folder: "/realestate/properties"
                });

                return response.url;
            })
        );

        property.images.push(...uploadedImages);

        await property.save();

        res.status(200).json({
            message: "Property images uploaded successfully",
            images: property.images
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to upload property images"
        });
    }
};
module.exports = { createProperty, getAllProperties, getPropertyById, updateProperty, deleteProperty, uploadPropertyImages };