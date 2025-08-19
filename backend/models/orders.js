import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, default: 1 },
});

const OrderSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    address: { type: String, required: true },
    province: { type: String, required: true },
    city: { type: String, required: true },
    zipCode: { type: String, required: true },
    email: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    items: [ItemSchema],
    total: { type: Number, required: true },
    orderId: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
    // ⚠️  Do **not** store card data – use a payment gateway instead.
  },
  { versionKey: false }
);

export default mongoose.model("Order", OrderSchema);
