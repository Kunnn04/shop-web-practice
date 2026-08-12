import { model, Schema, type InferSchemaType } from 'mongoose'

const colorSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false },
)

const productSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    originalPrice: Number,
    discount: Number,
    rating: { type: Number, required: true, default: 0 },
    reviewCount: Number,
    images: { type: [String], required: true, default: [] },
    description: String,
    colors: { type: [colorSchema], default: [] },
    sizes: { type: [String], default: [] },
    category: String,
    dressStyle: String,
    filterColors: { type: [String], default: [] },
    filterSizes: { type: [String], default: [] },
    createdAt: Date,
  },
  {
    timestamps: true,
  },
)

export type ProductDocument = InferSchemaType<typeof productSchema>
export const ProductModel = model('Product', productSchema)
