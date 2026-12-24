const express = require("express");
const router = express.Router();

const {
    createProperty,
    getAllProperties,
    getPropertyById,
    getMyProperties,
    updateProperty,
    deleteProperty,
    uploadPropertyImages
} = require("../controllers/propertyController");

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get("/my", protect, getMyProperties);
router.post("/", protect, createProperty);
router.get("/", getAllProperties);
router.get("/:id", getPropertyById);
router.put("/:id", protect, updateProperty);
router.delete("/:id", protect, deleteProperty);
router.post("/:id/images", protect, upload.array("images", 4), uploadPropertyImages);

module.exports = router;
