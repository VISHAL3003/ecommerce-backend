const profile=require("../../../controllers/customer/v1/profileController");
const auth=require("../../../middleware/auth");
const express=require("express");
const router=express.Router();

router.route("/view").get(auth,profile.profileDetails);
router.route("/addAddress").post(auth,profile.addAddress);
router.route("/changePassword").post(auth,profile.changePassword);

module.exports=router;