const express = require("express");

const {
  getTopRatedProjects
} = require(
  "../controllers/analyticsController"
);

const router = express.Router();

router.get(
  "/top-rated",
  getTopRatedProjects
);

module.exports = router;