const express = require("express");
const router = express.Router();

//const userModel = require("../models/userModel")


const adminController = require("../../controller/adminController/adminController");
const { validateSignUpRequest, validateSignInRequest,isRequestValidated } = require("../../validators/userValidation");

router.post("/admin/signup",validateSignUpRequest,isRequestValidated,adminController.signUp);
router.post("/admin/signin",validateSignInRequest,isRequestValidated, adminController.signIn);


module.exports = router;
