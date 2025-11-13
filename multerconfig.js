const multer = require("multer");
const path = require("path");

// Define storage engine
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "public/uploads/"); // Files will be stored in 'uploads/' directory
    },
    filename: function (req, file, cb) {
        const uniqueName = `${Date.now()}-${file.originalname}`;
        cb(null, uniqueName); // Unique filename to avoid conflicts
    }
});

// Multer middleware configuration
const upload = multer({
    storage: storage,
});

module.exports = upload;