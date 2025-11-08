const express = require("express");
const app = express();
const env = require("dotenv");
env.config(); /// Environment variables
const mongoose = require("mongoose")
const path = require("path");


mongoose.connect(`mongodb://0.0.0.0:27017/${process.env.MONGO_DB_NAME}`)
    .then(() => {
        console.log("Connection established...");
    })
    .catch((err) => {
        console.log("Error " + err);
    })
//routes
const userRoutes = require("./routes/user");
const adminRoutes = require("./routes/adminRoutes/admin");
const categoryRoutes = require("./routes/category");
const productRoutes = require("./routes/productRoute")
const cartRoutes = require("./routes/cartRoute")


app.use(express.json());
app.use("/public", express.static(path.join(__dirname, "uploads")))
app.use("/api", adminRoutes);
app.use("/api", userRoutes);
app.use("/api", categoryRoutes);
app.use("/api", productRoutes);
app.use("/api", cartRoutes);



app.listen(process.env.PORT, () => {
    console.log(`Server is running on Port ${process.env.PORT}`)
})