const cart = require("../../../controllers/customer/v1/cartController");
const auth = require("../../../middleware/auth");
const express = require("express");
const router = express.Router();

router.route("/add").post(auth, cart.addToCart);
router.route("/cartList").get(auth, cart.listCart);
router.route("/update").put(auth, cart.updateCart);
router.route("/delete/:id").delete(auth, cart.deleteCartItem);
router.route("/clear").delete(auth, cart.clearCart);

module.exports = router;
