const express = require("express");

const router = express.Router();

// Import the Admin v1 router
const adminRoutes = require("./Admin/v1/index");

// Use the Admin v1 router
router.use(require("./Admin/v1/index"));
router.use(require("./Customer/v1/index"));

module.exports = router;
