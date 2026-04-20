const router = require('express').Router()
const TenantProfile = require('../models/TenantProfile')
const { protect, requireRole } = require('../middleware/auth')

// GET /api/tenant/profile — own profile
router.get('/profile', protect, requireRole('tenant', 'admin'), async (req, res) => {
  try {
    const profile = await TenantProfile.findOne({ userId: req.user._id })
      .populate('userId', 'name email phone')
      .populate('rentHistory.propertyId', 'title location')
    if (!profile) return res.status(404).json({ message: 'Profile not found' })
    res.json(profile)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/tenant/:userId — public score (for landlords)
router.get('/:userId', protect, async (req, res) => {
  try {
    const profile = await TenantProfile.findOne({ userId: req.params.userId })
      .populate('userId', 'name verified')
    if (!profile) return res.status(404).json({ message: 'Profile not found' })
    // Return limited public info
    res.json({
      score: profile.score,
      verificationLevel: profile.verificationLevel,
      verifications: profile.verifications,
      rentHistoryCount: profile.rentHistory.length,
      onTimeRate: profile.rentHistory.length
        ? Math.round((profile.rentHistory.filter(h => h.paidOnTime).length / profile.rentHistory.length) * 100)
        : 0,
      user: profile.userId,
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/tenant/history — add rent history entry
router.post('/history', protect, requireRole('tenant', 'admin'), async (req, res) => {
  try {
    const profile = await TenantProfile.findOne({ userId: req.user._id })
    if (!profile) return res.status(404).json({ message: 'Profile not found' })

    profile.rentHistory.push(req.body)
    profile.recalculateScore()
    await profile.save()
    res.json(profile)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// PATCH /api/tenant/verify — update verification flags
router.patch('/verify', protect, requireRole('tenant', 'admin'), async (req, res) => {
  try {
    const profile = await TenantProfile.findOne({ userId: req.user._id })
    if (!profile) return res.status(404).json({ message: 'Profile not found' })

    const { nationalId, incomeProof, phone, kraPin } = req.body
    if (nationalId !== undefined) profile.verifications.nationalId = nationalId
    if (incomeProof !== undefined) profile.verifications.incomeProof = incomeProof
    if (phone !== undefined) profile.verifications.phone = phone
    if (kraPin !== undefined) profile.verifications.kraPin = kraPin

    profile.recalculateScore()
    await profile.save()
    res.json(profile)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
