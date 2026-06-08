const express = require("express");
const router = express.Router();

router.use("/customer/signup", require("./user"));
router.use("/customer/auth", require("./auth"));
router.use("/customer/cart", require("./cart"));
router.use("/customer/profile", require("./profile"));
router.use("/customer/payments", require("./payments"));

module.exports = router;
