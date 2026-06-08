const express = require("express");
const router = express.Router();
const auth = require("../../../middleware/auth");

router.route("/test").get(auth, (req, res) => {
  res.success("Test route in Admin v1");
});

module.exports = router;
