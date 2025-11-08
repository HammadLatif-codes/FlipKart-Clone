const cartModel = require("../models/cartModel");

const addItemToCart = (req, res) => {

    cartModel.findOne({ user: req.user._id })
        .exec((errors, cart) => {
            if (errors) res.status(400).json({ errors })
            if (cart) {
                // if cart already exist,update the existing cart
                const product = req.body.cartItems.product;
                const isItemAlreadyExist = cart.cartItems.find(c => c.product == product);
                let condition, action;

                if (isItemAlreadyExist) {
                    condition = { "user": req.user._id, "cartItems.product": product };
                    update = {
                        "$set": {
                            "cartItems.$": {
                                ...req.body.cartItems,
                                quantity: isItemAlreadyExist.quantity + req.body.cartItems.quantity
                            }
                        }
                    };


                } else {

                    condition = { user: req.user._id };
                    update = {
                        "$push": { cartItems: req.body.cartItems }
                    }
                }

                cartModel.findOneAndUpdate(condition, update)
                    .exec((errors, item) => {
                        if (errors) res.status(400).json({ errors })
                        if (item) {
                            res.status(201).json({ item })
                        }
                    })



            }
            else {
                // if cart not exist create a cart
                const cartOBJ = new cartModel({
                    user: req.user._id,
                    cartItems: [req.body.cartItems]
                })
                cartOBJ.save((errors, items) => {
                    if (errors) res.status(400).json({ errors })
                    if (items) {
                        res.status(201).json({ items })
                    }
                })
            }

        })
}



module.exports = { addItemToCart }