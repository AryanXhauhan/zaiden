const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: false,
    ref: 'User'
  },
  guestDetails: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true }
  },
  orderItems: [
    {
      name: { type: String, required: true },
      qty: { type: Number, required: true },
      image: { type: String, required: true },
      price: { type: Number, required: true },
      product: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Product'
      }
    }
  ],
  totalPrice: {
    type: Number,
    required: true,
    default: 0.0
  },
  paymentStatus: {
    type: String,
    required: true,
    default: 'Pending',
    enum: ['Pending', 'Completed', 'Failed']
  },
  paymentMethod: {
    type: String,
    required: true,
    default: 'Razorpay'
  },
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  deliveryStatus: {
    type: String,
    required: true,
    default: 'Pending',
    enum: ['Pending', 'Shipped', 'Delivered']
  }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
