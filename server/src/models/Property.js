const mongoose = require('mongoose')

const propertySchema = new mongoose.Schema({
  landlordId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  deposit: { type: Number, required: true },
  location: {
    county: String,
    area: String,
    address: String,
    lat: Number,
    lng: Number,
  },
  type: {
    type: String,
    enum: ['Bedsitter', 'Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', '4 Bedroom'],
    required: true,
  },
  images: [{ url: String, tag: String, publicId: String }],
  amenities: [String],
  availability: { type: Boolean, default: true },
  boosted: { type: Boolean, default: false },
  boostExpiry: Date,
  verified: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  inquiries: { type: Number, default: 0 },
}, { timestamps: true })

propertySchema.index({ 'location.lat': 1, 'location.lng': 1 })
propertySchema.index({ price: 1 })
propertySchema.index({ type: 1 })

module.exports = mongoose.model('Property', propertySchema)
