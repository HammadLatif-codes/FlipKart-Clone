const category = require("../models/categoryModel");
const slugify = require("slugify");

function fetchCategories (categories, parentID = null)
{
    const categoryList = [];
    let category;
    if(parentID === null)
    {
       category = categories.filter(cat=> cat.parentID == undefined)
    }
    else
       {
        category = categories.filter(cat=> cat.parentID == parentID)
       }
    for (cat of category)  
    {
        categoryList.push({
            _id : cat._id,
            name : cat.name,
            slug : cat.slug,
            children : fetchCategories(categories, cat._id )
        })
    } 
    return categoryList;
} 

const createCategory = (req, res) => {
    try {
        
        const categoryObj = new category(
            {
                name: req.body.name,
                slug: slugify(req.body.name)
                
            })

        if(req.file)
        {
            categoryObj.categoryImage = process.env.API + "/public/" + req.file.filename;
        }    
        if (req.body.parentID) {
            categoryObj.parentID = req.body.parentID;
        }
        const result = categoryObj.save((error, category) => {
            if (error) res.status(400).json({ error })
            if (category) res.status(201).json({ category })
        });

    }
    catch (err) {
        res.send(err.message)
    }
}

const viewCategory = (req, res)=>{
    category.find({})
    .exec((errors,categories)=>{
        if (errors) res.status(400).json({ errors })
        if (categories) 
        {
            const categoryList = fetchCategories(categories)
            res.status(201).json({ categoryList })
        }
    })

}

module.exports = { createCategory,  viewCategory  }

