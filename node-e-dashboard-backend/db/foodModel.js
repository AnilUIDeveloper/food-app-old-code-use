const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },

  // store both prices
  prices: {
    half: { type: Number, required: true },
    full: { type: Number, required: true },
  },

  // fixed quantity options
  qtyOptions: {
    type: [Number],
    default: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
});

module.exports = mongoose.model("foods", foodSchema);
