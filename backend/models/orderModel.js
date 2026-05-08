import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },
    customerPhone: {
      type: String,
      default: '',
    },
    customerAddress: {
      type: String,
      default: '',
    },
    items: [
      {
        name: { type: String, required: true },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['Pending', 'Preparing', 'Out for delivery', 'Delivered'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

const orderModel = mongoose.models.order || mongoose.model('Order', orderSchema);

export default orderModel;
