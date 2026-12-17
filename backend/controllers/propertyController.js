const Property = require("../models/Property");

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
module.exports = { createProperty, getAllProperties, getPropertyById, updateProperty, deleteProperty };