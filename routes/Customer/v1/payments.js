const payments = require('../../../controllers/customer/v1/payment');
const auth = require("../../../middleware/auth");
const express = require("express");
const router = express.Router();

router.route("/create-order").post(auth, payments.createOrder);
router.route("/validate-payment").post(auth, payments.validatePayment);

module.exports = router;