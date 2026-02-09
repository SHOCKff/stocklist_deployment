const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    
    name: {
      type: String,
      required: true,
      trim: true,
    },
    place: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
},
   { timestamps: true },
   
);

module.exports = mongoose.model("battery_collection", itemSchema);
