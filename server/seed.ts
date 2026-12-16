import mongoose from 'mongoose'
import { staticDestinations, staticSafaris } from '../shared/safaris.js'
import { connectToMongo } from './db.js'
import { loadEnvironment } from './environment.js'
import { DestinationModel } from './models/Destination.js'
import { SafariModel } from './models/Safari.js'

const retiredSafariSlugs = ['2-day-beach-to-tsavo-east-west'] as const

async function seed() {
  loadEnvironment()
  const mongoUri = process.env.MONGODB_URI
  if (!mongoUri) {
    throw new Error('Set MONGODB_URI in your local .env file before running the seed script.')
  }

  await connectToMongo(mongoUri)

  await Promise.all(
    staticSafaris.map((safari, index) => {
      const durationDays = Number(safari.days.match(/\d+/)?.[0])

      return SafariModel.updateOne(
        { slug: safari.slug },
        {
          $set: {
            title: safari.title,
            daysLabel: safari.days,
            ...(Number.isFinite(durationDays) && durationDays > 0 ? { durationDays } : {}),
            destinations: [safari.place],
            category: safari.category,
            startingPoint: safari.startingPoint,
            priceDisplay: safari.price,
            images: [{ url: safari.image, altText: safari.imageAlt, isCover: true, sortOrder: 0 }],
            externalUrl: safari.url,
            isFeatured: safari.featured ?? false,
            sortOrder: index,
            status: 'published',
            ...(safari.summary !== undefined ? { summary: safari.summary } : {}),
            ...(safari.route !== undefined ? { route: safari.route } : {}),
            ...(safari.vehicle !== undefined ? { vehicle: safari.vehicle } : {}),
            ...(safari.detailSections !== undefined ? { detailSections: safari.detailSections } : {}),
            ...(safari.highlights !== undefined ? { highlights: safari.highlights } : {}),
            ...(safari.activities !== undefined ? { activities: safari.activities } : {}),
            ...(safari.accommodationOptions !== undefined ? { accommodationOptions: safari.accommodationOptions } : {}),
            ...(safari.itinerary !== undefined ? { itinerary: safari.itinerary } : {}),
            ...(safari.pricingTiers !== undefined ? { pricingTiers: safari.pricingTiers } : {}),
            ...(safari.pricingOptions !== undefined ? { pricingOptions: safari.pricingOptions } : {}),
            ...(safari.pricingLabel !== undefined ? { pricingLabel: safari.pricingLabel } : {}),
            ...(safari.pricingNotes !== undefined ? { pricingNotes: safari.pricingNotes } : {}),
            ...(safari.inclusions !== undefined ? { inclusions: safari.inclusions } : {}),
            ...(safari.exclusions !== undefined ? { exclusions: safari.exclusions } : {}),
          },
          $setOnInsert: { slug: safari.slug },
        },
        { upsert: true, runValidators: true },
      )
    }),
  )

  await Promise.all(
    retiredSafariSlugs.map((slug) =>
      SafariModel.updateOne({ slug }, { $set: { status: 'draft', isFeatured: false } }),
    ),
  )

  await Promise.all(
    staticDestinations.map((destination, index) => {
      return DestinationModel.updateOne(
        { slug: destination.slug },
        {
          $set: {
            name: destination.name,
            detail: destination.detail,
            summary: destination.summary,
            image: destination.image,
            imageAlt: destination.imageAlt,
            isFeatured: true,
            sortOrder: index,
            status: 'published',
          },
          $setOnInsert: { slug: destination.slug },
        },
        { upsert: true, runValidators: true },
      )
    }),
  )

  console.log(`Seeded ${staticSafaris.length} safaris and ${staticDestinations.length} destinations.`)
}

seed()
  .catch((error: unknown) => {
    console.error('Database seed failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await mongoose.disconnect()
  })
