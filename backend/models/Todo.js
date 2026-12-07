const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    status: {
        type: String,
        enum: ["Pending", "Completed"],
        default: "Pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Todo", todoSchema);