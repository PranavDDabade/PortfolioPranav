import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    type: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 600 },
    tags: [{ type: String, trim: true }],
    url: { type: String, required: true, trim: true },
    source: { type: String, default: '', trim: true },
    image: { type: String, default: '', trim: true },
    imageAlt: { type: String, default: '', trim: true },
    phoneImage: { type: String, default: '', trim: true },
    highlights: [{ type: String, trim: true }],
    flow: [{ type: String, trim: true }],
    panel: { type: String, default: '', trim: true },
    visualType: { type: String, enum: ['image', 'heartArt'], default: 'image' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
)

export default mongoose.model('Project', projectSchema)
