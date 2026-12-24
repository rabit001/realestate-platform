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
        const {
            location,
            propertyType,
            minPrice,
            maxPrice,
            minArea,
            maxArea,
            page = 1,
            limit = 10,
            sortBy = "createdAt",
            sortOrder = "desc"
        } = req.query;

        const filter = {};

        if (location) {
            const escapedLocation = location.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            filter.location = { $regex: escapedLocation, $options: "i" };
        }

        const allowedTypes = ["Apartment", "House", "Villa", "Plot", "Commercial"];

        if (propertyType) {
            if (!allowedTypes.includes(propertyType)) {
                return res.status(400).json({
                    message: "Invalid property type"
                });
            }

            filter.propertyType = propertyType;
        }

        const priceMin = minPrice === undefined ? undefined : Number(minPrice);
        const priceMax = maxPrice === undefined ? undefined : Number(maxPrice);
        const areaMin = minArea === undefined ? undefined : Number(minArea);
        const areaMax = maxArea === undefined ? undefined : Number(maxArea);

        const numericValues = [priceMin, priceMax, areaMin, areaMax];

        if (numericValues.some(value => value !== undefined && (!Number.isFinite(value) || value < 0))) {
            return res.status(400).json({
                message: "Price and area filters must be valid non-negative numbers"
            });
        }

        if (priceMin !== undefined && priceMax !== undefined && priceMin > priceMax) {
            return res.status(400).json({
                message: "Minimum price cannot be greater than maximum price"
            });
        }

        if (areaMin !== undefined && areaMax !== undefined && areaMin > areaMax) {
            return res.status(400).json({
                message: "Minimum area cannot be greater than maximum area"
            });
        }

        if (priceMin !== undefined || priceMax !== undefined) {
            filter.price = {};
            if (priceMin !== undefined) filter.price.$gte = priceMin;
            if (priceMax !== undefined) filter.price.$lte = priceMax;
        }

        if (areaMin !== undefined || areaMax !== undefined) {
            filter.area = {};
            if (areaMin !== undefined) filter.area.$gte = areaMin;
            if (areaMax !== undefined) filter.area.$lte = areaMax;
        }

        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        if (!Number.isInteger(pageNumber) || pageNumber < 1) {
            return res.status(400).json({
                message: "Page must be a positive integer"
            });
        }

        if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 50) {
            return res.status(400).json({
                message: "Limit must be between 1 and 50"
            });
        }

        const allowedSortFields = ["createdAt", "price", "area"];

        if (!allowedSortFields.includes(sortBy)) {
            return res.status(400).json({
                message: "Invalid sort field"
            });
        }

        if (!["asc", "desc"].includes(sortOrder)) {
            return res.status(400).json({
                message: "Sort order must be asc or desc"
            });
        }

        const sortDirection = sortOrder === "asc" ? 1 : -1;
        const skip = (pageNumber - 1) * limitNumber;

        const total = await Property.countDocuments(filter);

        const properties = await Property.find(filter)
            .populate("owner", "name email")
            .sort({ [sortBy]: sortDirection })
            .skip(skip)
            .limit(limitNumber);

        res.status(200).json({
            total,
            page: pageNumber,
            limit: limitNumber,
            totalPages: Math.ceil(total / limitNumber),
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

const getMyProperties = async (req, res) => {
    try {
        const properties = await Property.find({
            owner: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            count: properties.length,
            properties
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch your properties"
        });
    }
};
module.exports = { getMyProperties, createProperty, getAllProperties, getPropertyById, updateProperty, deleteProperty, uploadPropertyImages };
