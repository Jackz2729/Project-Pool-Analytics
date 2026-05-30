const express = require("express");

const {
  addUpdate
} = require("../controllers/updateController");

const router = express.Router();

router.post("/", addUpdate);

module.exports = router;