const router = require('express').Router()
const Review = require('../models/Review')
const ViewingRequest = require('../models/ViewingRequest')
const Property = require('../models/Property')
const { protect } = require('../middleware/auth')

// POST /api/reviews
router.post('/', protect, async (req, res) => {
  try {
    const { toUserId, propertyId, rating, comment, type } = req.body
    const review = await Review.create({ fromUserId: req.user._id, toUserId, propertyId, rating, comment, type })
    res.status(201).json(review)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/reviews/testimonials — public reviews for homepage
router.get('/testimonials', async (req, res) => {
  try {
    const reviews = await Review.find({ type: 'landlord-review', rating: { $gte: 4 } })
      .populate('fromUserId', 'name')
      .sort({ createdAt: -1 })
      .limit(4)
    // Shape into testimonial format
    const testimonials = reviews.map((r, i) => ({
      _id: r._id,
      name: r.fromUserId?.name || 'Anonymous',
      role: 'Verified Tenant, Nairobi',
      quote: r.comment,
      rating: r.rating,
      image: `/images/testimonial_0${(i % 4) + 1}${i < 2 ? '_portrait' : ''}.jpg`,
    }))
    res.json(testimonials)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/reviews/user/:userId
router.get('/user/:userId', async (req, res) => {
  try {
    const reviews = await Review.find({ toUserId: req.params.userId })
      .populate('fromUserId', 'name')
      .sort({ createdAt: -1 })
    res.json(reviews)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/reviews/viewing
router.post('/viewing', protect, async (req, res) => {
  try {
    const { propertyId, message, preferredDate } = req.body
    const property = await Property.findById(propertyId)
    if (!property) return res.status(404).json({ message: 'Property not found' })

    property.inquiries += 1
    await property.save()

    const request = await ViewingRequest.create({
      tenantId: req.user._id,
      propertyId,
      landlordId: property.landlordId,
      message,
      preferredDate,
    })
    res.status(201).json(request)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/reviews/viewings/mine — landlord sees their requests
router.get('/viewings/mine', protect, async (req, res) => {
  try {
    const requests = await ViewingRequest.find({ landlordId: req.user._id })
      .populate('tenantId', 'name email phone')
      .populate('propertyId', 'title location')
      .sort({ createdAt: -1 })
    res.json(requests)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// PATCH /api/reviews/viewing/:id — landlord approves/rejects
router.patch('/viewing/:id', protect, async (req, res) => {
  try {
    const request = await ViewingRequest.findOneAndUpdate(
      { _id: req.params.id, landlordId: req.user._id },
      { status: req.body.status },
      { new: true }
    )
    if (!request) return res.status(404).json({ message: 'Not found' })
    res.json(request)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
