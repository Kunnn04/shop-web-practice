import { model, Schema, type InferSchemaType } from 'mongoose'

const cartItemSchema = new Schema(
  {
    productId: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    selectedColor: String,
    selectedSize: String,
  },
  { _id: false },
)

const cartSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    items: { type: [cartItemSchema], default: [] },
  },
  {
    timestamps: true,
  },
)

export type CartDocument = InferSchemaType<typeof cartSchema>
export const CartModel = model('Cart', cartSchema)
