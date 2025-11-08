const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const categorySchema = new mongoose.Schema(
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
          categoryImage : {type: String},
        parentID:
        {
            type: String,

        }

    }, { timestamps: true })

module.exports = mongoose.model("categories", categorySchema);