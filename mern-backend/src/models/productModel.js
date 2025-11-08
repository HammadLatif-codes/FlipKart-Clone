const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const productSchema = new mongoose.Schema(
    {
        name:
        {
            type: String,
            required: true,
            trim: true,
            unique: true
        },
        slug: {
            type: String,
            required: true,
            index : true,
            unique: true,
         
          },
        description:
        {
            type: String,
            required : true,
            trim: true
        },
        price : 
        {
            type : Number,
            required : true
        },
        quantity :{
            type : Number,
            required : true
        },
        offer : 
        {
            type : Number
        },
        productPictures : [
            { img : 
                 {type: String}
            }
        ],
        reviews :[
            {
                userID :{type : mongoose.Schema.Types.ObjectId, ref : "user"},  // foreign key -- here linking
                review : String
            }
        ],
        category : {
            type :  mongoose.Schema.Types.ObjectId, ref : "categories" // foreign key -- here linking
        },
        createdBy : {
            type : mongoose.Schema.Types.ObjectId, ref : "user",   // foreign key -- here linking
        },
        createdAt : Date

    }, { timestamps: true })

module.exports = mongoose.model("Product", productSchema);