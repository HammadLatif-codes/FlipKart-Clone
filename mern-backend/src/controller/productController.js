const productModel = require("../models/productModel");
const slugify = require("slugify");
const shortid = require("shortid");

const createProduct = ((req, res) =>{
 
  const {name, price, description,quantity, category, createdBy} = req.body;
  let productPictures = [];

  if(req.files.length > 0)
  {
    productPictures = req.files.map(file=>{
      return {img : file.filename}
    })
  }

  const ProductObj = new productModel({
    name : name,
    slug : slugify(name),
    price,
    description,
    quantity,
    productPictures,
    category,
    createdBy : req.user._id
// "63ba33647a943fbfd6b655bf"
  })
  ProductObj.save((errors,product)=>{
    if(errors) res.status(400).json({errors});
    if(product)
    {
      res.status(200).json({product})
    }
  })
  
    
})
 
module.exports = {createProduct}