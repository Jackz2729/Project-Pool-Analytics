const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {

    if (file.fieldname === "zip_file") {
      cb(null, "uploads/zip");
    }

    else if (file.fieldname === "presentation_file") {
      cb(null, "uploads/presentations");
    }

    else {
      cb(null, "uploads/documents");
    }
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024
  }
});

module.exports = upload;