const auth = require("../../../controllers/customer/v1/authController");
const express = require("express");
const router = express.Router();

router.route("/login").post(auth.login);

module.exports = router;