const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    products: [
      {
        productName: String,
        quantity: Number,
        price : Number,
      },
    ],
    status: {
      type: String,
      enum: ["PLACED", "DELIVERED", "CANCELLED"],
      default: "PLACED",
    },
    orderDeliveredAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);
