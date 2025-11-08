const express = require("express");
const { requireSignIn, adminMiddleware } = require("../../common-middleware/index");
const router = express.Router();
//const userModel = require("../models/userModel")


const categoryController = require("../controller/categoryController");
const multer = require("multer");
const shortid = require("shortid");
const path = require("path")

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, path.join(path.dirname(__dirname), "uploads" ) )
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
      cb(null, shortid.generate() + '-' + file.originalname)
    }
  })

  const upload = multer({storage});  

router.post("/category/create", requireSignIn,adminMiddleware, upload.single("categoryImage"), categoryController.createCategory)
router.get("/category/view", categoryController.viewCategory)



module.exports = router;
