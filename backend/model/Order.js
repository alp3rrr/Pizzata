const mongoose = require('mongoose');
const { type } = require('os');

const { Schema } = mongoose;

const orderSchema = new Schema({
  userEmail: String,
  phone: String,
  street: String,
  postalCode: String,
  city: String,
  country: String,
  restaurant: String,
  cartProducts: [{
    image: String,
    name: String,
    category: String,
    basePrice: Number,
    size: {
      name: String,
      price: Number,
    },
    extras: [{
      name: String,
      price: Number,
    }],
  }],
  state: {
    type: String,
    default: 'Preparing',
  },
  paid: Boolean,
}, {
  timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
