const express = require("express");
const rateLimit = require("express-rate-limit");
const { searchPropertiesAI } = require("../controllers/aiController");

const router = express.Router();

const aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many AI search requests. Please try again later."
    }
});

router.post("/search", aiLimiter, searchPropertiesAI);

module.exports = router;
