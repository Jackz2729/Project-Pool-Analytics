const express = require("express");

const {
  createProject,
  getProjects,
  getProjectById,
  updateProjectStatus
} = require("../controllers/projectController");

const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post(
  "/",
  upload.fields([
    {
      name: "zip_file",
      maxCount: 1
    },
    {
      name: "presentation_file",
      maxCount: 1
    },
    {
      name: "supporting_docs",
      maxCount: 5
    }
  ]),
  createProject
);

router.get("/", getProjects);

router.get("/:id", getProjectById);

router.put("/:id/status", updateProjectStatus);

module.exports = router;