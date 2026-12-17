const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        propertyType: {
            type: String,
            required: true,
            enum: ["Apartment", "House", "Villa", "Plot", "Commercial"]
        },
        location: {
            type: String,
            required: true,
            trim: true
        },
        area: {
            type: Number,
            required: true,
            min: 0
        },
        bedrooms: {
            type: Number,
            default: 0
        },
        bathrooms: {
            type: Number,
            default: 0
        },
        images: [{
            type: String
        }],
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Property = mongoose.model("Property", propertySchema);

module.exports = Property;