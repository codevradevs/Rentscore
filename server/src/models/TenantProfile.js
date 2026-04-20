const mongoose = require('mongoose')

const rentHistorySchema = new mongoose.Schema({
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
  landlordId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  address: String,
  amount: Number,
  paidOnTime: { type: Boolean, default: true },
  duration: String,
  review: String,
  startDate: Date,
  endDate: Date,
})

const tenantProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  score: { type: Number, default: 500 },
  verificationLevel: { type: Number, default: 0, min: 0, max: 4 },
  verifications: {
    nationalId: { type: Boolean, default: false },
    incomeProof: { type: Boolean, default: false },
    phone: { type: Boolean, default: false },
    kraPin: { type: Boolean, default: false },
  },
  rentHistory: [rentHistorySchema],
  complaints: [{ description: String, date: Date, resolved: Boolean }],
}, { timestamps: true })

// Recalculate score based on history
tenantProfileSchema.methods.recalculateScore = function () {
  const history = this.rentHistory
  if (history.length === 0) {
    this.score = 500
    return
  }
  const onTimeCount = history.filter(h => h.paidOnTime).length
  const onTimeRate = (onTimeCount / history.length) * 100

  const verLevel = (
    (this.verifications.nationalId ? 1 : 0) +
    (this.verifications.incomeProof ? 1 : 0) +
    (this.verifications.phone ? 1 : 0) +
    (this.verifications.kraPin ? 1 : 0)
  )
  this.verificationLevel = verLevel

  // Scoring formula (max 850)
  const paymentScore = (onTimeRate / 100) * 340       // 40% weight → max 340
  const incomeScore = (verLevel >= 2 ? 1 : verLevel / 2) * 170  // 20% weight → max 170
  const reviewScore = Math.min(history.length * 20, 170)         // 20% weight → max 170
  const verScore = (verLevel / 4) * 170                          // 20% weight → max 170

  this.score = Math.round(Math.min(paymentScore + incomeScore + reviewScore + verScore, 850))
}

module.exports = mongoose.model('TenantProfile', tenantProfileSchema)
