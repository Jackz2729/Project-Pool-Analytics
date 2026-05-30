const express = require("express");

const {
  verifyProfessorAccess
} = require(
  "../controllers/accessController"
);

const router = express.Router();

router.post(
  "/verify",
  verifyProfessorAccess
);

module.exports = router;