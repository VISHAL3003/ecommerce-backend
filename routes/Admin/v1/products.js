const products = require("../../../controllers/admin/v1/productsController");
const auth = require("../../../middleware/auth");
const express = require("express");
const router = express.Router();

router.route("/add").post(auth, products.addProduct);
router.route("/list").get(products.getAllProducts);
router.route("/:id").get(products.getProductById);

module.exports = router;
