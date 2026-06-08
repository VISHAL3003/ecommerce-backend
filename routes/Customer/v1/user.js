const signup = require("../../../controllers/customer/v1/signupController");
const auth = require("../../../middleware/auth");
const express = require("express");
const router = express.Router();

router.route("/register").post(signup.signUp);

module.exports = router;
