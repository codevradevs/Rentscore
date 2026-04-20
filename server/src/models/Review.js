const mongoose = require('mongoose')

const reviewSchema = new mongoose.Schema({
  fromUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  toUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String, required: true },
  type: { type: String, enum: ['tenant-review', 'landlord-review'], required: true },
}, { timestamps: true })

module.exports = mongoose.model('Review', reviewSchema)
