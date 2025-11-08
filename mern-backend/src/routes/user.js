const express = require("express");
const router = express.Router();
//const userModel = require("../models/userModel")


const userController = require("../controller/userController");
const { validateSignUpRequest,validateSignInRequest, isRequestValidated } = require("../validators/userValidation");


router.post("/signup",validateSignUpRequest,isRequestValidated, userController.insertUser);
router.post("/signin", validateSignInRequest ,isRequestValidated,userController.SignInUser);



module.exports = router;
