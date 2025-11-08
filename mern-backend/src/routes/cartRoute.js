const express = require("express");
const { requireSignIn, userMiddleware, adminMiddleware } = require("../../common-middleware/index");
const router = express.Router();
//const userModel = require("../models/userModel")


const cartController = require("../controller/cartController");


router.post("/user/cart/add", requireSignIn,userMiddleware ,cartController.addItemToCart)

//  there will be userMiddleware

module.exports = router;
