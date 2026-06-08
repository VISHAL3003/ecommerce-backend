const categories = require("../../../controllers/admin/v1/categoriesController");
const auth = require("../../../middleware/auth");
const express = require("express");
const router = express.Router();

router.route("/add").post(auth, categories.addCategory);

module.exports = router;