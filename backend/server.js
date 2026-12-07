const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Todo Routes
app.use("/api/todos", require("./routes/todoRoutes"));

// Test API
app.get("/", (req, res) => {
    res.send("Todo Backend is Running!");
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(process.env.PORT || 5000, () => {
        console.log("Server running on port 5000");
    });
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error);
});