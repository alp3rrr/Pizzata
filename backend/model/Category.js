const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  restaurantId: {
    type: String,
    required: true
  },
});

categorySchema.index({ name: 1, restaurantId: 1 }, { unique: true });

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;
