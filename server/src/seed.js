require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')
const Property = require('./models/Property')
const TenantProfile = require('./models/TenantProfile')
const Review = require('./models/Review')

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('Connected to MongoDB')

  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    Property.deleteMany({}),
    TenantProfile.deleteMany({}),
    Review.deleteMany({}),
  ])
  console.log('Cleared existing data')

  const hash = (p) => bcrypt.hash(p, 12)

  // Create landlords
  const landlords = await User.insertMany([
    { name: 'James Mwangi', email: 'james@rentscore.co.ke', phone: '+254711000001', passwordHash: await hash('password123'), role: 'landlord', verified: true },
    { name: 'Grace Wanjiku', email: 'grace@rentscore.co.ke', phone: '+254711000002', passwordHash: await hash('password123'), role: 'landlord', verified: true },
    { name: 'Peter Otieno', email: 'peter@rentscore.co.ke', phone: '+254711000003', passwordHash: await hash('password123'), role: 'landlord', verified: true },
    { name: 'Amina Hassan', email: 'amina@rentscore.co.ke', phone: '+254711000004', passwordHash: await hash('password123'), role: 'landlord', verified: true },
    { name: 'David Kamau', email: 'david@rentscore.co.ke', phone: '+254711000005', passwordHash: await hash('password123'), role: 'landlord', verified: true },
    { name: 'Sarah Njeri', email: 'sarah@rentscore.co.ke', phone: '+254711000006', passwordHash: await hash('password123'), role: 'landlord', verified: true },
  ])
  console.log('Landlords created')

  // Create tenants
  const tenants = await User.insertMany([
    { name: 'Amina Osei', email: 'amina.osei@gmail.com', phone: '+254722000001', passwordHash: await hash('password123'), role: 'tenant', verified: true },
    { name: 'Brian Njoroge', email: 'brian@gmail.com', phone: '+254722000002', passwordHash: await hash('password123'), role: 'tenant', verified: true },
    { name: 'Cynthia Achieng', email: 'cynthia@gmail.com', phone: '+254722000003', passwordHash: await hash('password123'), role: 'tenant', verified: false },
  ])
  console.log('Tenants created')

  // Create properties with local image paths (served from /images/ in frontend)
  const propertiesData = [
    {
      landlordId: landlords[0]._id,
      title: 'Modern Apartment in Kilimani',
      description: 'A sleek, fully-furnished 1-bedroom apartment in the heart of Kilimani. Quiet neighborhood, close to Yaya Centre and major bus routes. Water and WiFi included.',
      price: 18500, deposit: 18500,
      type: '1 Bedroom',
      location: { county: 'Nairobi', area: 'Kilimani', address: 'Kilimani Road, Nairobi', lat: -1.2921, lng: 36.7820 },
      images: [
        { url: '/images/house-01-exterior.jpg', tag: 'exterior' },
        { url: '/images/house-01-livingroom.jpg', tag: 'livingroom' },
        { url: '/images/house-01-kitchen.jpg', tag: 'kitchen' },
        { url: '/images/house-01-masterbedroom.jpg', tag: 'masterbedroom' },
        { url: '/images/house-01-bedroom2.jpg', tag: 'secondarybedroom' },
        { url: '/images/house-01-bathroom.jpg', tag: 'bathroom' },
        { url: '/images/house-01-dining.jpg', tag: 'dining' },
        { url: '/images/house-01-backyard.jpg', tag: 'backyard' },
        { url: '/images/house-01-streetview.jpg', tag: 'streetview' },
        { url: '/images/house-01-entrance.jpg', tag: 'entrance' },
      ],
      amenities: ['WiFi', 'Parking', 'Security', 'Water'],
      verified: true, views: 1240, inquiries: 38,
    },
    {
      landlordId: landlords[1]._id,
      title: 'Spacious Townhouse',
      description: 'A beautiful 3-bedroom townhouse in Lavington with a private garden. Perfect for families. Close to international schools and shopping malls.',
      price: 35000, deposit: 70000,
      type: '3 Bedroom',
      location: { county: 'Nairobi', area: 'Lavington', address: 'Lavington Green, Nairobi', lat: -1.2773, lng: 36.7756 },
      images: [
        { url: '/images/house-02-exterior.jpg', tag: 'exterior' },
        { url: '/images/house-02-livingroom.jpg', tag: 'livingroom' },
        { url: '/images/house-02-kitchen.jpg', tag: 'kitchen' },
        { url: '/images/house-02-masterbedroom.jpg', tag: 'masterbedroom' },
        { url: '/images/house-02-bedroom2.jpg', tag: 'secondarybedroom' },
        { url: '/images/house-02-bathroom.jpg', tag: 'bathroom' },
        { url: '/images/house-02-dining.jpg', tag: 'dining' },
        { url: '/images/house-02-backyard.jpg', tag: 'backyard' },
        { url: '/images/house-02-streetview.jpg', tag: 'streetview' },
        { url: '/images/house-02-entrance.jpg', tag: 'entrance' },
      ],
      amenities: ['WiFi', 'Parking', 'Garden', 'Gym', 'Security'],
      verified: true, views: 890, inquiries: 24,
    },
    {
      landlordId: landlords[2]._id,
      title: 'Cozy Bedsitter',
      description: 'Affordable and cozy bedsitter along Ngong Road. Ideal for students and young professionals. Water and WiFi included in rent.',
      price: 12000, deposit: 12000,
      type: 'Bedsitter',
      location: { county: 'Nairobi', area: 'Ngong Road', address: 'Ngong Road, Nairobi', lat: -1.3031, lng: 36.7668 },
      images: [
        { url: '/images/house-03-exterior.jpg', tag: 'exterior' },
        { url: '/images/house-03-livingroom.jpg', tag: 'livingroom' },
        { url: '/images/house-03-kitchen.jpg', tag: 'kitchen' },
        { url: '/images/house-03-masterbedroom.jpg', tag: 'masterbedroom' },
        { url: '/images/house-03-bedroom2.jpg', tag: 'secondarybedroom' },
        { url: '/images/house-03-bathroom.jpg', tag: 'bathroom' },
        { url: '/images/house-03-dining.jpg', tag: 'dining' },
        { url: '/images/house-03-backyard.jpg', tag: 'backyard' },
        { url: '/images/house-03-streetview.jpg', tag: 'streetview' },
        { url: '/images/house-03-entrance.jpg', tag: 'entrance' },
      ],
      amenities: ['WiFi', 'Water', 'Security'],
      verified: true, views: 560, inquiries: 15,
    },
    {
      landlordId: landlords[3]._id,
      title: 'Luxury Penthouse',
      description: 'Premium 2-bedroom penthouse in Westlands with rooftop access, pool, and gym. Stunning city views. Ideal for executives and expats.',
      price: 85000, deposit: 170000,
      type: '2 Bedroom',
      location: { county: 'Nairobi', area: 'Westlands', address: 'Westlands Road, Nairobi', lat: -1.2676, lng: 36.8062 },
      images: [
        { url: '/images/house-04-exterior.jpg', tag: 'exterior' },
        { url: '/images/house-04-livingroom.jpg', tag: 'livingroom' },
        { url: '/images/house-04-kitchen.jpg', tag: 'kitchen' },
        { url: '/images/house-04-masterbedroom.jpg', tag: 'masterbedroom' },
        { url: '/images/house-04-bedroom2.jpg', tag: 'secondarybedroom' },
        { url: '/images/house-04-bathroom.jpg', tag: 'bathroom' },
        { url: '/images/house-04-dining.jpg', tag: 'dining' },
        { url: '/images/house-04-backyard.jpg', tag: 'backyard' },
        { url: '/images/house-04-streetview.jpg', tag: 'streetview' },
        { url: '/images/house-04-entrance.jpg', tag: 'entrance' },
      ],
      amenities: ['WiFi', 'Parking', 'Pool', 'Gym', 'Security', 'Rooftop'],
      verified: true, views: 2100, inquiries: 61,
    },
    {
      landlordId: landlords[4]._id,
      title: 'Family Bungalow',
      description: 'Spacious 4-bedroom bungalow in the serene Karen suburb. Large compound, mature garden, and ample parking. Perfect for large families.',
      price: 45000, deposit: 90000,
      type: '4 Bedroom',
      location: { county: 'Nairobi', area: 'Karen', address: 'Karen Road, Nairobi', lat: -1.3524, lng: 36.7073 },
      images: [
        { url: '/images/house-05-exterior.jpg', tag: 'exterior' },
        { url: '/images/house-05-livingroom.jpg', tag: 'livingroom' },
        { url: '/images/house-05-kitchen.jpg', tag: 'kitchen' },
        { url: '/images/house-05-masterbedroom.jpg', tag: 'masterbedroom' },
        { url: '/images/house-05-bedroom2.jpg', tag: 'secondarybedroom' },
        { url: '/images/house-05-bathroom.jpg', tag: 'bathroom' },
        { url: '/images/house-05-dining.jpg', tag: 'dining' },
        { url: '/images/house-05-backyard.jpg', tag: 'backyard' },
        { url: '/images/house-05-streetview.jpg', tag: 'streetview' },
        { url: '/images/house-05-entrance.jpg', tag: 'entrance' },
      ],
      amenities: ['WiFi', 'Parking', 'Garden', 'Security', 'Solar', 'Water Tank'],
      verified: true, views: 740, inquiries: 19,
    },
    {
      landlordId: landlords[5]._id,
      title: 'Modern Studio',
      description: 'Contemporary studio apartment in Kileleshwa. Open-plan design, modern finishes, and access to a shared gym. Great for young professionals.',
      price: 22000, deposit: 44000,
      type: 'Studio',
      location: { county: 'Nairobi', area: 'Kileleshwa', address: 'Kileleshwa, Nairobi', lat: -1.2800, lng: 36.7900 },
      images: [
        { url: '/images/house-06-exterior.jpg', tag: 'exterior' },
        { url: '/images/house-06-livingroom.jpg', tag: 'livingroom' },
        { url: '/images/house-06-kitchen.jpg', tag: 'kitchen' },
        { url: '/images/house-06-masterbedroom.jpg', tag: 'masterbedroom' },
        { url: '/images/house-06-bedroom2.jpg', tag: 'secondarybedroom' },
        { url: '/images/house-06-bathroom.jpg', tag: 'bathroom' },
        { url: '/images/house-06-dining.jpg', tag: 'dining' },
        { url: '/images/house-06-backyard.jpg', tag: 'backyard' },
        { url: '/images/house-06-streetview.jpg', tag: 'streetview' },
        { url: '/images/house-06-entrance.jpg', tag: 'entrance' },
      ],
      amenities: ['WiFi', 'Parking', 'Gym', 'Security'],
      verified: true, views: 980, inquiries: 27,
    },
  ]

  const properties = await Property.insertMany(propertiesData)
  console.log('Properties created')

  // Create tenant profiles with real rent history
  await TenantProfile.create({
    userId: tenants[0]._id,
    score: 742,
    verificationLevel: 3,
    verifications: { nationalId: true, incomeProof: true, phone: true, kraPin: false },
    rentHistory: [
      { propertyId: properties[0]._id, landlordId: landlords[0]._id, address: 'Kilimani Apt', amount: 18000, paidOnTime: true, duration: 'Jan 2022 – Dec 2022', review: 'Excellent tenant, always paid on time.' },
      { propertyId: properties[2]._id, landlordId: landlords[2]._id, address: 'Ngong Rd Bedsitter', amount: 10000, paidOnTime: true, duration: 'Jan 2021 – Dec 2021', review: 'Very clean and respectful.' },
    ],
  })

  await TenantProfile.create({
    userId: tenants[1]._id,
    score: 620,
    verificationLevel: 2,
    verifications: { nationalId: true, incomeProof: false, phone: true, kraPin: false },
    rentHistory: [
      { propertyId: properties[1]._id, landlordId: landlords[1]._id, address: 'Lavington Townhouse', amount: 30000, paidOnTime: false, duration: 'Mar 2022 – Feb 2023', review: 'Paid late twice but communicated well.' },
    ],
  })

  await TenantProfile.create({
    userId: tenants[2]._id,
    score: 500,
    verificationLevel: 1,
    verifications: { nationalId: false, incomeProof: false, phone: true, kraPin: false },
    rentHistory: [],
  })
  console.log('Tenant profiles created')

  // Create landlord reviews
  await Review.insertMany([
    { fromUserId: tenants[0]._id, toUserId: landlords[0]._id, propertyId: properties[0]._id, rating: 5, comment: 'Very responsive landlord, fixed issues quickly.', type: 'landlord-review' },
    { fromUserId: tenants[1]._id, toUserId: landlords[1]._id, propertyId: properties[1]._id, rating: 4, comment: 'Good landlord, property well maintained.', type: 'landlord-review' },
    { fromUserId: tenants[0]._id, toUserId: landlords[3]._id, propertyId: properties[3]._id, rating: 5, comment: 'Premium experience, worth every shilling.', type: 'landlord-review' },
    { fromUserId: tenants[2]._id, toUserId: landlords[4]._id, propertyId: properties[4]._id, rating: 4, comment: 'Great family home, peaceful neighborhood.', type: 'landlord-review' },
  ])
  console.log('Reviews created')

  console.log('\n✅ Seed complete!')
  console.log('\nTest accounts:')
  console.log('Tenant:   amina.osei@gmail.com / password123')
  console.log('Landlord: james@rentscore.co.ke / password123')
  process.exit(0)
}

seed().catch((err) => { console.error(err); process.exit(1) })
