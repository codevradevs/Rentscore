const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['tenant', 'landlord', 'admin'], default: 'tenant' },
  nationalId: { type: String, default: '' },
  verified: { type: Boolean, default: false },
  avatar: { type: String, default: '' },
}, { timestamps: true })

userSchema.methods.matchPassword = async function (password) {
  return bcrypt.compare(password, this.passwordHash)
}

module.exports = mongoose.model('User', userSchema)
