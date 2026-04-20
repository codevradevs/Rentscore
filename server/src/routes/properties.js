const router = require('express').Router()
const cloudinary = require('cloudinary').v2
const multer = require('multer')
const Property = require('../models/Property')
const User = require('../models/User')
const Review = require('../models/Review')
const { protect, requireRole } = require('../middleware/auth')

// Multer memory storage for Cloudinary upload
const storage = multer.memoryStorage()
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } })

const streamifier = require('streamifier')

const uploadToCloudinary = (buffer, folder, tag) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, tags: [tag], transformation: [{ quality: 'auto', fetch_format: 'auto' }] },
      (err, result) => (err ? reject(err) : resolve(result))
    )
    streamifier.createReadStream(buffer).pipe(stream)
  })

// GET /api/properties/landlord/mine — landlord's own listings (MUST be before /:id)
router.get('/landlord/mine', protect, requireRole('landlord', 'admin'), async (req, res) => {
  try {
    const properties = await Property.find({ landlordId: req.user._id }).sort({ createdAt: -1 })
    res.json(properties)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/properties — search & filter
router.get('/', async (req, res) => {
  try {
    const { type, minPrice, maxPrice, amenities, search, sort, page = 1, limit = 12 } = req.query
    const query = { availability: { $ne: false } }

    if (type && type !== 'All') query.type = type
    if (minPrice || maxPrice) {
      query.price = {}
      if (minPrice) query.price.$gte = Number(minPrice)
      if (maxPrice) query.price.$lte = Number(maxPrice)
    }
    if (amenities) {
      const list = amenities.split(',')
      query.amenities = { $all: list }
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { 'location.area': { $regex: search, $options: 'i' } },
        { 'location.county': { $regex: search, $options: 'i' } },
      ]
    }

    let sortObj = { boosted: -1, createdAt: -1 }
    if (sort === 'price_asc') sortObj = { price: 1 }
    if (sort === 'price_desc') sortObj = { price: -1 }

    const skip = (Number(page) - 1) * Number(limit)
    const [properties, total] = await Promise.all([
      Property.find(query)
        .populate('landlordId', 'name email phone verified')
        .sort(sortObj)
        .skip(skip)
        .limit(Number(limit)),
      Property.countDocuments(query),
    ])

    // Attach landlord score (avg rating from reviews)
    const enriched = await Promise.all(
      properties.map(async (p) => {
        const reviews = await Review.find({ toUserId: p.landlordId._id, type: 'landlord-review' })
        const avgRating = reviews.length
          ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 100 + 500)
          : 750
        return { ...p.toObject(), landlordScore: Math.min(avgRating, 850) }
      })
    )

    res.json({ properties: enriched, total, page: Number(page), pages: Math.ceil(total / Number(limit)) })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/properties/:id
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('landlordId', 'name email phone verified')
    if (!property) return res.status(404).json({ message: 'Property not found' })

    // Increment views
    property.views += 1
    await property.save()

    const reviews = await Review.find({ toUserId: property.landlordId._id, type: 'landlord-review' })
      .populate('fromUserId', 'name')
    const landlordScore = reviews.length
      ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 100 + 500)
      : 750

    res.json({ ...property.toObject(), landlordScore: Math.min(landlordScore, 850), reviews })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/properties — landlord creates listing
router.post('/', protect, requireRole('landlord', 'admin'), upload.array('images', 10), async (req, res) => {
  try {
    const { title, description, price, deposit, type, county, area, address, lat, lng, amenities } = req.body

    let images = []
    if (req.files && req.files.length > 0) {
      const tags = ['exterior', 'livingroom', 'kitchen', 'masterbedroom', 'secondarybedroom', 'bathroom', 'dining', 'backyard', 'streetview', 'entrance']
      images = await Promise.all(
        req.files.map((file, i) =>
          uploadToCloudinary(file.buffer, 'rentscore/properties', tags[i] || 'other').then((r) => ({
            url: r.secure_url,
            tag: tags[i] || 'other',
            publicId: r.public_id,
          }))
        )
      )
    }

    const property = await Property.create({
      landlordId: req.user._id,
      title, description,
      price: Number(price),
      deposit: Number(deposit),
      type,
      location: { county, area, address, lat: Number(lat) || 0, lng: Number(lng) || 0 },
      images,
      amenities: amenities ? JSON.parse(amenities) : [],
    })

    res.status(201).json(property)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// PATCH /api/properties/:id
router.patch('/:id', protect, requireRole('landlord', 'admin'), async (req, res) => {
  try {
    const property = await Property.findOne({ _id: req.params.id, landlordId: req.user._id })
    if (!property) return res.status(404).json({ message: 'Not found or not your listing' })
    Object.assign(property, req.body)
    await property.save()
    res.json(property)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// DELETE /api/properties/:id
router.delete('/:id', protect, requireRole('landlord', 'admin'), async (req, res) => {
  try {
    const property = await Property.findOneAndDelete({ _id: req.params.id, landlordId: req.user._id })
    if (!property) return res.status(404).json({ message: 'Not found or not your listing' })
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
