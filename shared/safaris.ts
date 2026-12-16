export const safariCategories = ['Road safari', 'Air safari', 'Safari & beach', 'Beach stay'] as const

export type SafariCategory = (typeof safariCategories)[number]

export const safariStartingPoints = ['Mombasa & Diani', 'Nairobi', 'Malindi & Watamu', 'Diani & South Coast'] as const

export type SafariStartingPoint = (typeof safariStartingPoints)[number]

export type SafariCard = {
  slug: string
  title: string
  days: string
  place: string
  image: string
  imageAlt: string
  category: SafariCategory
  price: string
  url: string
  featured?: boolean
  startingPoint?: SafariStartingPoint
}

export type DestinationCard = {
  slug: string
  name: string
  detail: string
  summary: string
  image: string
  imageAlt: string
  className: string
}

export type SafariItineraryItem = {
  day: number
  title: string
  description: string
  accommodation?: string
}

export type SafariPricingTier = {
  travelers: number
  pricePerPerson: number
  currency: string
}

export type SafariPricingOption = SafariPricingTier & {
  season?: string
  vehicle?: string
  accommodation?: string
}

export type SafariContentSection = {
  heading: string
  paragraphs: string[]
}

export type SafariAccommodationGroup = {
  level: 'Superior Luxury' | 'Luxury' | 'Comfort' | 'Economy'
  properties: Array<{ area: string; name: string }>
}

export type SafariSeed = SafariCard & {
  summary?: string
  route?: string
  vehicle?: string
  detailSections?: SafariContentSection[]
  highlights?: string[]
  activities?: string[]
  accommodationOptions?: SafariAccommodationGroup[]
  itinerary?: SafariItineraryItem[]
  pricingTiers?: SafariPricingTier[]
  pricingOptions?: SafariPricingOption[]
  pricingLabel?: string
  pricingNotes?: string[]
  inclusions?: string[]
  exclusions?: string[]
}

type SafariSeedSource = Omit<SafariSeed, 'slug'> & { slug?: string }

type SourcedSafariSeed = Pick<
  SafariSeed,
  | 'slug'
  | 'title'
  | 'days'
  | 'place'
  | 'image'
  | 'imageAlt'
  | 'category'
  | 'startingPoint'
  | 'route'
  | 'vehicle'
  | 'detailSections'
  | 'highlights'
  | 'activities'
  | 'accommodationOptions'
  | 'pricingLabel'
  | 'pricingNotes'
  | 'itinerary'
  | 'pricingTiers'
  | 'pricingOptions'
  | 'inclusions'
  | 'exclusions'
> & { summary: string; price?: string }

type SeasonalPriceGrid = {
  vehicle?: string
  accommodation?: string
  seasons?: string[]
  rates: Array<{ travelers: number; prices: number[] }>
}

const media = 'https://www.frenzyadventures.com/wp-content/uploads'

function buildPricingOptions(grids: SeasonalPriceGrid[]): SafariPricingOption[] {
  return grids.flatMap((grid) =>
    grid.rates.flatMap((rate) => {
      const baseOption = {
          travelers: rate.travelers,
          currency: 'USD',
          ...(grid.vehicle ? { vehicle: grid.vehicle } : {}),
          ...(grid.accommodation ? { accommodation: grid.accommodation } : {}),
      }

      if (!grid.seasons?.length) {
        const pricePerPerson = rate.prices[0]
        if (pricePerPerson === undefined) {
          throw new Error(`Missing price for a group of ${rate.travelers}.`)
        }
        return [{ ...baseOption, pricePerPerson }]
      }

      return grid.seasons.map((season, index) => {
        const pricePerPerson = rate.prices[index]
        if (pricePerPerson === undefined) {
          throw new Error(`Missing ${season} price for a group of ${rate.travelers}.`)
        }
        return { ...baseOption, pricePerPerson, season }
      })
    }),
  )
}

function sourceSafari(safari: SourcedSafariSeed): SafariSeedSource {
  return { ...safari, price: safari.price ?? 'Price on request', url: '' }
}

const safariSeeds: SafariSeedSource[] = [
  {
    title: 'Lion King Safari',
    days: '3 days',
    place: 'Tsavo East & Ngutuni Sanctuary',
    image: `${media}/2026/05/Big-Five-Safaris-3-650x450.webp`,
    imageAlt: 'Wildlife on safari in Kenya',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $677 per person',
    url: 'https://www.frenzyadventures.com/tour/lion-king-safari-3-days/',
    featured: true,
    summary:
      'A three-day safari from Kenya’s coast to Tsavo East, combining game drives in Ngutuni Sanctuary and Tsavo East National Park with lodge stays and a night game drive.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 1350, currency: 'USD' },
      { travelers: 2, pricePerPerson: 946, currency: 'USD' },
      { travelers: 3, pricePerPerson: 811, currency: 'USD' },
      { travelers: 4, pricePerPerson: 744, currency: 'USD' },
      { travelers: 5, pricePerPerson: 704, currency: 'USD' },
      { travelers: 6, pricePerPerson: 677, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'From the coast to Ngutuni Sanctuary',
        description:
          'Leave your beach hotel early for the 2.5–3 hour drive to Ngutuni Sanctuary. Arrive around 9:00 am for a morning game drive, then have lunch and check into Ngutuni Lodge, overlooking its waterhole. After a rest, head out around 3:30 pm for an afternoon drive among elephants, buffalo, giraffes, waterbucks, lions, and leopards. Return to the lodge before a 7:00 pm night game drive, dinner, and overnight stay.',
        accommodation: 'Ngutuni Lodge',
      },
      {
        day: 2,
        title: 'Explore Tsavo East National Park',
        description:
          'After breakfast, take a packed lunch into Tsavo East for a full day of game viewing. Look for red elephants, buffalo, giraffes, zebras, waterbucks, gazelles, and lions. Visit Lugard’s Falls, known for crocodiles and hippos, and stop for a picnic before continuing your afternoon drive. Return to the lodge for dinner and the night.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 3,
        title: 'Sunrise game drive and return to the coast',
        description:
          'Set out for an early game drive from 6:30 to 8:30 am as the sun rises over Tsavo East. Return to the lodge for breakfast, check out, and travel back to your beach hotel.',
      },
    ],
  },
  {
    title: 'Tsavo East & Ngutuni Sanctuary',
    days: '2 days',
    place: 'Tsavo East & Ngutuni Sanctuary',
    image: `${media}/2026/05/ngutuni-sanctuary-kenya-main-650x450.jpg`,
    imageAlt: 'Elephants in Tsavo East National Park',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $324 per person',
    url: 'https://www.frenzyadventures.com/tour/tsavo-east-national-park-ngutuni-sanctuary-for-2-days/',
    summary:
      'A two-day safari from the coast to Tsavo East, with morning and afternoon game drives, an overnight stay at Ngutuni Lodge, and time to explore the sanctuary.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 772, currency: 'USD' },
      { travelers: 2, pricePerPerson: 503, currency: 'USD' },
      { travelers: 3, pricePerPerson: 413, currency: 'USD' },
      { travelers: 4, pricePerPerson: 369, currency: 'USD' },
      { travelers: 5, pricePerPerson: 342, currency: 'USD' },
      { travelers: 6, pricePerPerson: 324, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Coast to Tsavo East',
        description:
          'Depart your beach hotel around 6:30–7:00 am and travel inland as the scenery changes from coast to savannah. Arrive in Tsavo East around 9:00 am for a game drive through midday. Check in at Ngutuni Safari Lodge for lunch and a short rest, then head out for an afternoon drive in search of elephants, lions, giraffes, and other wildlife. Return at sunset for dinner and an overnight stay.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 2,
        title: 'Morning game drive and return to the beach',
        description:
          'Start with an early game drive as the sun rises, then return to the lodge for breakfast. Enjoy one last drive through the sanctuary, have lunch, and check out. Travel back to your beach hotel, arriving in the late afternoon.',
      },
    ],
  },
  {
    title: 'Big Five Safari',
    days: '4 days',
    place: 'Tsavo East & Tsavo West',
    image: `${media}/2026/02/mother-elephant-650x450.webp`,
    imageAlt: 'An elephant and her calf in the wild',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $1,234 per person',
    url: 'https://www.frenzyadventures.com/tour/big-five-safaris-for-4-days/',
    summary:
      'A four-day coast-to-savannah safari through Tsavo East and Tsavo West, with game drives at Ngutuni Sanctuary, the Rhino Sanctuary, and Mzima Springs.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 2157, currency: 'USD' },
      { travelers: 2, pricePerPerson: 1603, currency: 'USD' },
      { travelers: 3, pricePerPerson: 1418, currency: 'USD' },
      { travelers: 4, pricePerPerson: 1326, currency: 'USD' },
      { travelers: 5, pricePerPerson: 1271, currency: 'USD' },
      { travelers: 6, pricePerPerson: 1234, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Coast to Ngutuni Sanctuary',
        description:
          'Travel from your coastal hotel to Ngutuni Sanctuary in Tsavo East, arriving around 9:30 am for a game drive before lunch. Check in at Ngutuni Safari Lodge, then head out again in the afternoon to look for lions, red elephants, buffalo, giraffes, and zebras around the sanctuary and its waterhole. Return to the lodge for dinner and the night.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 2,
        title: 'Discover Tsavo West',
        description:
          'After breakfast, check out and travel to Tsavo West National Park, arriving around lunchtime. In the afternoon, visit the Rhino Sanctuary and explore the park’s varied landscapes and wildlife, including rhinos, giraffes, antelopes, zebras, and birds. Return to your lodge for dinner and overnight.',
      },
      {
        day: 3,
        title: 'Mzima Springs and the savannah',
        description:
          'After breakfast, visit Mzima Springs, a natural oasis known for hippos and crocodiles. Continue to Ashnil Lodge for lunch and check-in, then spend the afternoon on safari looking for dik-diks, Thomson’s gazelles, and waterbucks.',
        accommodation: 'Ashnil Lodge',
      },
      {
        day: 4,
        title: 'Morning drive and return to Mombasa',
        description:
          'Enjoy an early morning game drive from 6:30 to 8:30 am, have breakfast, then check out and begin the return journey to Mombasa.',
      },
    ],
  },
  {
    title: 'Beach to Savannah',
    days: '8 days',
    place: 'Coast, Tsavo, Amboseli & Maasai Mara',
    image: `${media}/2026/05/Great-Kenya-Safari-Beach-to-Savannah-650x450.webp`,
    imageAlt: 'A Kenya safari combining coast and savannah',
    category: 'Safari & beach',
    startingPoint: 'Mombasa & Diani',
    price: 'From $3,298 per person',
    url: 'https://www.frenzyadventures.com/tour/great-kenya-safari-beach-to-savannah-for-8-days/',
    summary:
      'An eight-day journey from the coast through Tsavo East, Amboseli, Lake Naivasha, Maasai Mara, and Lake Nakuru, ending in Nairobi.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 6119, currency: 'USD' },
      { travelers: 2, pricePerPerson: 4427, currency: 'USD' },
      { travelers: 3, pricePerPerson: 3862, currency: 'USD' },
      { travelers: 4, pricePerPerson: 3580, currency: 'USD' },
      { travelers: 5, pricePerPerson: 3411, currency: 'USD' },
      { travelers: 6, pricePerPerson: 3298, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Coast to Tsavo East',
        description:
          'Leave the coast early and drive to Tsavo East, arriving around 9:00 am for a game drive. Check in at Ngutuni Lodge for lunch and a rest, then head out for an afternoon drive among elephants, buffalo, giraffes, waterbucks, lions, and leopards. Return for a night game drive, dinner, and overnight.',
        accommodation: 'Ngutuni Lodge',
      },
      {
        day: 2,
        title: 'Journey to Amboseli',
        description:
          'After breakfast, travel to Amboseli and check in around lunchtime. Set out for an afternoon game drive beneath views of Mount Kilimanjaro, with chances to see elephants, warthogs, leopards, zebras, and giraffes. Return for dinner and the night.',
        accommodation: 'Kilima Safari Camp',
      },
      {
        day: 3,
        title: 'A full day in Amboseli',
        description:
          'Start with an early game drive as Amboseli wakes, exploring the park for elephants, lions, cheetahs, antelopes, giraffes, zebras, and wildebeest. Enjoy a picnic lunch in the park, continue wildlife viewing through the afternoon, then return to camp for dinner and overnight.',
        accommodation: 'Kilima Safari Camp',
      },
      {
        day: 4,
        title: 'Lake Naivasha and Crescent Island',
        description:
          'After breakfast, travel to Naivasha and check in around lunchtime. Take a boat ride on Lake Naivasha to look for hippos and birdlife, then visit Crescent Island Game Sanctuary for a close-up wildlife walk. Return to the lodge for dinner and overnight.',
        accommodation: 'Naivasha Sopa Lodge',
      },
      {
        day: 5,
        title: 'Into the Maasai Mara',
        description:
          'Travel to the Maasai Mara, arriving in time for lunch and check-in. Head out on your first game drive across the plains, looking for predators such as lions, cheetahs, and hyenas, as well as elephants, giraffes, and zebras. Return for dinner and overnight.',
        accommodation: 'Mara Fig Tree Camp',
      },
      {
        day: 6,
        title: 'Full-day Maasai Mara safari',
        description:
          'Spend the day exploring the Mara on morning and afternoon game drives, with time for breakfast and lunch at camp or in the park. Search for the Big Five and other wildlife across the plains, then enjoy a sunset sundowner before returning to camp for dinner.',
        accommodation: 'Mara Fig Tree Camp',
      },
      {
        day: 7,
        title: 'Maasai Mara to Lake Nakuru',
        description:
          'Travel from the Mara to Lake Nakuru Sopa Lodge. After lunch and check-in, take an afternoon game drive in Lake Nakuru National Park, known for flamingos, rhinos, lions, giraffes, and scenic lake views. Return to the lodge for dinner and overnight.',
        accommodation: 'Lake Nakuru Sopa Lodge',
      },
      {
        day: 8,
        title: 'Morning safari and onward to Nairobi',
        description:
          'Enjoy an early morning game drive before breakfast. Check out and travel to Nairobi, with lunch along the way, arriving in the afternoon for drop-off at your hotel or the airport.',
      },
    ],
  },
  {
    title: 'Jambo Kenya Safari',
    days: '5 days',
    place: 'Tsavo, Amboseli & Ziwani',
    image: `${media}/2026/05/Jambo-Kenya-Safari-Ultimate-Wildlife-Safari-Adventure-650x450.webp`,
    imageAlt: 'A safari vehicle out exploring Kenya',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $1,496 per person',
    url: 'https://www.frenzyadventures.com/tour/jambo-kenya-safari-5-days-ultimate-wildlife-safari-adventure/',
    summary:
      'A five-day safari through Tsavo East, Tsavo West, Amboseli, and Voyager Ziwani, finishing with a return to the beach.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 2650, currency: 'USD' },
      { travelers: 2, pricePerPerson: 1958, currency: 'USD' },
      { travelers: 3, pricePerPerson: 1727, currency: 'USD' },
      { travelers: 4, pricePerPerson: 1611, currency: 'USD' },
      { travelers: 5, pricePerPerson: 1542, currency: 'USD' },
      { travelers: 6, pricePerPerson: 1496, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Explore Tsavo East',
        description:
          'Depart your hotel or the airport at 6:00 am for Tsavo East and Ngutuni Sanctuary. Look for the Big Five, zebras, giraffes, antelopes, and birds on your game drives. Check in at the lodge for lunch, take a short rest, then head out again in the afternoon before dinner and overnight.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 2,
        title: 'Tsavo East to Tsavo West',
        description:
          'After breakfast, travel toward Tsavo West on a scenic route with a game drive along the way. Check in at Ngulia Safari Lodge for lunch, then visit the Rhino Sanctuary in the afternoon. Return to the lodge for dinner and overnight.',
        accommodation: 'Ngulia Safari Lodge',
      },
      {
        day: 3,
        title: 'Mzima Springs and Amboseli',
        description:
          'After breakfast, check out and game-drive through Tsavo West, stopping at Mzima Springs. Continue to Amboseli and Kilima Camp for lunch and check-in. Take an afternoon game drive with views of Mount Kilimanjaro and opportunities to see elephants, lions, buffalo, leopards, hyenas, cheetahs, and birdlife. Dinner and overnight at camp.',
        accommodation: 'Amboseli Kilima Camp',
      },
      {
        day: 4,
        title: 'Guided nature walk at Voyager Ziwani',
        description:
          'Travel from Amboseli to Voyager Ziwani, arriving around lunchtime. After check-in, join a guided nature walk with a park ranger and look for wildlife such as hippos and crocodiles around the water. Return to the lodge for dinner and overnight.',
        accommodation: 'Voyager Ziwani',
      },
      {
        day: 5,
        title: 'Return to the beach',
        description:
          'After breakfast, check out and begin the scenic drive back to your beach hotel. Arrive in time to relax by the coast and bring your safari to a close.',
      },
    ],
  },
  {
    title: 'Theatre of the Wild',
    days: '3 days',
    place: 'Taita Hills & Tsavo East',
    image: `${media}/2026/06/Tsavo-Elephant2-650x450.webp`,
    imageAlt: 'Elephants roaming across Tsavo',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $833 per person',
    url: 'https://www.frenzyadventures.com/tour/theatre-of-the-wild-3-days-safari-salt-lick-satao/',
    summary:
      'A three-day safari combining Taita Hills Wildlife Sanctuary and Tsavo East, with overnight stays at Salt Lick Lodge and Satao Camp.',
    pricingTiers: [
      { travelers: 1, pricePerPerson: 1250, currency: 'USD' },
      { travelers: 2, pricePerPerson: 1000, currency: 'USD' },
      { travelers: 3, pricePerPerson: 917, currency: 'USD' },
      { travelers: 4, pricePerPerson: 875, currency: 'USD' },
      { travelers: 5, pricePerPerson: 850, currency: 'USD' },
      { travelers: 6, pricePerPerson: 833, currency: 'USD' },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Taita Hills Wildlife Sanctuary',
        description:
          'Depart at 6:00 am for Taita Hills and arrive at Salt Lick Lodge in time for lunch. Spend the afternoon on a game drive in the sanctuary, looking for elephants, buffalo, leopards, lions, cheetahs, giraffes, zebras, antelopes, and birdlife. Visit the lodge’s underground tunnel and viewing bunker beside the waterhole before dinner and overnight.',
        accommodation: 'Salt Lick Lodge',
      },
      {
        day: 2,
        title: 'From Taita Hills to Tsavo East',
        description:
          'Begin with an early morning game drive, then return to the lodge for breakfast and check out. Continue by game drive toward Tsavo East, arriving at Satao Camp for lunch. Head out again in the afternoon to explore the park and look for its diverse wildlife. Dinner and overnight at camp.',
        accommodation: 'Satao Camp',
      },
      {
        day: 3,
        title: 'Morning game drive and return',
        description:
          'Set out early to look for lions, cheetahs, hyenas, and leopards. Return to the lodge for breakfast, check out, and enjoy a final game drive on the way out of the park.',
      },
    ],
  },
  {
    title: 'Swahili Beach Resort',
    days: '9 days',
    place: 'Diani',
    image: `${media}/2025/12/swahili-beach-resort.webp`,
    imageAlt: 'Swahili Beach Resort on the Kenya coast',
    category: 'Beach stay',
    price: 'From $3,189 per person',
    url: 'https://www.frenzyadventures.com/tour/swahili-beach-resort/',
    summary:
      'A nine-day Kenya escape combining Maasai Mara and Amboseli safaris, a Tsavo East game drive, and time to unwind at Swahili Beach Resort in Diani.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [4071, 4121, 4191] },
          { travelers: 4, prices: [3360, 3410, 3480] },
          { travelers: 6, prices: [3189, 3239, 3309] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [4171, 4221, 4291] },
          { travelers: 4, prices: [3510, 3560, 3630] },
          { travelers: 6, prices: [3289, 3339, 3409] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to the Maasai Mara',
        description:
          'Meet at Nairobi Airport and travel through the Great Rift Valley and Narok to the Maasai Mara. Arrive in time for lunch at Mara Serena Lodge, then take an afternoon game drive in search of the Big Five and wildlife along the Mara River.',
        accommodation: 'Mara Serena Lodge',
      },
      {
        day: 2,
        title: 'Full day in the Maasai Mara',
        description:
          'Explore the Mara on a full-day game drive across its plains, returning to the lodge for lunch. An optional Maasai cultural village visit is available at extra cost.',
        accommodation: 'Mara Serena Lodge',
      },
      {
        day: 3,
        title: 'Maasai Mara to Amboseli',
        description:
          'After an early breakfast, drive back toward Nairobi for lunch, then continue to Amboseli. Arrive late in the day and enjoy a game drive en route before dinner.',
        accommodation: 'Amboseli Serena Lodge',
      },
      {
        day: 4,
        title: 'Explore Amboseli',
        description:
          'Enjoy morning and afternoon game drives in Amboseli, with opportunities to see elephants, lions, buffalo, leopards, cheetahs, and birdlife beneath Mount Kilimanjaro.',
        accommodation: 'Amboseli Serena Lodge',
      },
      {
        day: 5,
        title: 'Amboseli to Tsavo East',
        description:
          'Take an early drive for views of Kilimanjaro, then travel to Tsavo East. Stop for lunch at Ashnil Aruba Lodge and explore the park on an afternoon game drive.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 6,
        title: 'Tsavo East to Diani',
        description:
          'After breakfast, leave for Mombasa with a final game drive on the way. Check in at Swahili Beach Resort and enjoy a relaxed afternoon.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 7,
        title: 'A day by the ocean',
        description:
          'Enjoy a leisure day at the beach on a full-board basis. Optional activities include a bush tour or snorkeling.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 8,
        title: 'Relax at the coast',
        description:
          'Spend another day at leisure, with optional water sports or cultural tours.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 9,
        title: 'Departure from Mombasa',
        description:
          'Transfer to Mombasa Airport for your onward flight.',
      },
    ],
  },
  {
    title: 'Pinewood Beach Resort',
    days: '8 days',
    place: 'Diani',
    image: `${media}/2025/12/pinewood-resort-650x450.webp`,
    imageAlt: 'Pinewood Beach Resort on the Kenya coast',
    category: 'Beach stay',
    price: 'From $2,464 per person',
    url: 'https://www.frenzyadventures.com/tour/pinewood-beach-resort/',
    summary:
      'An eight-day Diani beach stay with a three-day loop through Tsavo East, Amboseli, and Tsavo West, plus time to relax at Pinewood Beach Resort.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2646, 3108, 3308] },
          { travelers: 4, prices: [2564, 2764, 2964] },
          { travelers: 6, prices: [2464, 2664, 2864] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3054, 3254, 3454] },
          { travelers: 4, prices: [2760, 2960, 3160] },
          { travelers: 6, prices: [2645, 2845, 3045] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Diani',
        description:
          'Arrive at Moi International Airport in Mombasa and transfer to Pinewood Beach Resort. Check in and enjoy the remainder of the day at leisure.',
        accommodation: 'Pinewood Beach Resort',
      },
      {
        day: 2,
        title: 'A day at the resort',
        description:
          'Relax at the resort. Optional activities include snorkeling at Wasini Island and bush excursions.',
        accommodation: 'Pinewood Beach Resort',
      },
      {
        day: 3,
        title: 'Safari in Tsavo East',
        description:
          'Set out early for Tsavo East and drive through Bachuma Gate. Enjoy a game drive before lunch and check-in at Ngutuni Safari Lodge, then head out again in the afternoon to look for wildlife and birds.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 4,
        title: 'Tsavo East to Amboseli',
        description:
          'Travel to Amboseli with game viewing along the way. After lunch and check-in, take an afternoon drive for elephants and views of Mount Kilimanjaro.',
        accommodation: 'Sentrim Safari Lodge',
      },
      {
        day: 5,
        title: 'Through Tsavo West',
        description:
          'After an early game drive and breakfast, travel to Tsavo West. Visit Shetani Lava Flow and Mzima Springs, where hippos and crocodiles can be seen, then check in and enjoy an afternoon game drive.',
        accommodation: 'Ngulia Safari Lodge',
      },
      {
        day: 6,
        title: 'Return to Mombasa',
        description:
          'Have an early breakfast and take a game drive on the way out. Stop for lunch at Ngutuni Lodge, then continue to your hotel in Mombasa.',
      },
      {
        day: 7,
        title: 'Leisure at Pinewood',
        description:
          'Enjoy a free day to relax and make use of the resort amenities.',
        accommodation: 'Pinewood Beach Resort',
      },
      {
        day: 8,
        title: 'Departure',
        description:
          'Spend the morning at leisure before your transfer to Moi International Airport.',
      },
    ],
  },
  {
    title: 'Papillon Beach Safari',
    days: '8 days',
    place: 'Diani',
    image: `${media}/2025/12/Papillon-lagoon-reef-650x383.webp`,
    imageAlt: 'A turquoise lagoon along Kenya’s coast',
    category: 'Safari & beach',
    price: 'From $2,245 per person',
    url: 'https://www.frenzyadventures.com/tour/papillon-beach-safari/',
    summary:
      'An eight-day all-inclusive coastal escape at Papillon Lagoon Reef with a two-day wildlife safari to Ngutuni Sanctuary and Taita Hills.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2646, 2908, 3108] },
          { travelers: 4, prices: [2364, 2564, 2764] },
          { travelers: 6, prices: [2264, 2464, 2664] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2854, 3054, 3254] },
          { travelers: 4, prices: [2360, 2560, 2760] },
          { travelers: 6, prices: [2245, 2445, 2645] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Arrive at Papillon Lagoon Reef',
        description:
          'Transfer from Moi International Airport to Papillon Lagoon Reef, check in, and enjoy the remainder of the day at leisure on an all-inclusive basis.',
        accommodation: 'Papillon Lagoon Reef',
      },
      {
        day: 2,
        title: 'Coastal relaxation',
        description:
          'Enjoy the resort and its all-inclusive amenities. Optional activities include a Wasini Island snorkeling trip or a bush tour.',
        accommodation: 'Papillon Lagoon Reef',
      },
      {
        day: 3,
        title: 'Ngutuni Sanctuary',
        description:
          'Leave early for Ngutuni Sanctuary, enjoying game viewing on the way to Ngutuni Safari Lodge. After lunch and a rest, take an afternoon drive in search of the Big Five, zebras, giraffes, and other wildlife.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 4,
        title: 'Taita Hills and Salt Lick',
        description:
          'After breakfast, travel to Taita Hills Sanctuary and game-drive en route to Salt Lick Lodge. Explore the sanctuary, home to abundant mammals and birdlife, then relax as wildlife gathers around the lodge waterholes.',
        accommodation: 'Taita Salt Lick Lodge',
      },
      {
        day: 5,
        title: 'Return to the coast',
        description:
          'Take an early game drive, return to the lodge for breakfast, then check out and drive back to Mombasa with game viewing on the way. Drop-off is at your hotel or the airport.',
      },
      {
        day: 6,
        title: 'Leisure at the resort',
        description:
          'Enjoy a free day at the resort.',
        accommodation: 'Papillon Lagoon Reef',
      },
      {
        day: 7,
        title: 'A final day by the sea',
        description:
          'Relax at the resort, with optional snorkeling or a bush tour.',
        accommodation: 'Papillon Lagoon Reef',
      },
      {
        day: 8,
        title: 'Departure',
        description:
          'Enjoy a relaxed morning before your transfer to Moi International Airport.',
      },
    ],
  },
  {
    title: 'Mombasa, Tsavo West & Amboseli',
    days: '7 days',
    place: 'Mombasa & parks',
    image: `${media}/2025/11/DIANI-NGUTUNI-SANTUARY-650x450.webp`,
    imageAlt: 'A Kenya safari from the coast to the parks',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $1,673 per person',
    url: 'https://www.frenzyadventures.com/tour/7-days-frenzy-safari-mombasa-tsavo-west-amboseli-mombasa/',
    summary:
      'The source page is titled as a seven-day safari but lists nine itinerary days. The itinerary combines Maasai Mara, Amboseli, Tsavo East, and a Swahili Beach Resort stay; confirm the duration and route before booking. Land Cruiser use is listed as an extra $60 per day per group.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level lodges / luxury camps',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2794, 3064, 3334] },
          { travelers: 4, prices: [2131, 2401, 2671] },
          { travelers: 6, prices: [1913, 2183, 2453] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Standard lodges / luxury camps',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2674, 2944, 3214] },
          { travelers: 4, prices: [2011, 2281, 2551] },
          { travelers: 6, prices: [1793, 2063, 2333] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Economy lodges / luxury camps',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2554, 2824, 3094] },
          { travelers: 4, prices: [1891, 2161, 2431] },
          { travelers: 6, prices: [1673, 1943, 2213] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to the Maasai Mara',
        description:
          'Travel from Nairobi through the Great Rift Valley and Narok to Mara Serena Lodge. After lunch, take an afternoon game drive along the plains and Mara River.',
        accommodation: 'Mara Serena Lodge',
      },
      {
        day: 2,
        title: 'Full day in the Maasai Mara',
        description:
          'Explore the Mara on a full-day game drive, returning to the lodge for lunch. An optional Maasai village visit is available at extra cost.',
        accommodation: 'Mara Serena Lodge',
      },
      {
        day: 3,
        title: 'Maasai Mara to Amboseli',
        description:
          'After breakfast, drive to Nairobi for lunch and continue to Amboseli, arriving late in the day with game viewing en route.',
        accommodation: 'Amboseli Serena Lodge',
      },
      {
        day: 4,
        title: 'Amboseli game drives',
        description:
          'Spend the day on morning and afternoon drives in Amboseli, looking for elephants, big cats, buffalo, and birdlife beneath Mount Kilimanjaro.',
        accommodation: 'Amboseli Serena Lodge',
      },
      {
        day: 5,
        title: 'Amboseli to Tsavo East',
        description:
          'Take an early game drive, then travel to Tsavo East. Have lunch at Ashnil Aruba Lodge and explore the park on an afternoon drive.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 6,
        title: 'Tsavo East to the coast',
        description:
          'After breakfast, leave for Mombasa with a final game drive en route. Check in at Swahili Beach Resort.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 7,
        title: 'Beach day',
        description:
          'Relax at the beach, with optional activities such as a bush tour or snorkeling.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 8,
        title: 'Leisure at the coast',
        description:
          'Enjoy a further day at leisure, with optional water sports or cultural tours.',
        accommodation: 'Swahili Beach Resort',
      },
      {
        day: 9,
        title: 'Departure from Mombasa',
        description:
          'Transfer to Mombasa Airport for your onward flight.',
      },
    ],
  },
  {
    title: 'Ngutuni, Taita Hills & Amboseli',
    days: '6 days',
    place: 'Southern Kenya',
    image: `${media}/2025/11/Ngutuni-Sanctuary-4-650x450.webp`,
    imageAlt: 'Wildlife in Ngutuni Sanctuary',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $1,251 per person',
    url: 'https://www.frenzyadventures.com/tour/6-days-ngutuni-sanctuary-taita-salt-lick-amboseli-tsavo-west-tsavo-east/',
    summary:
      'A six-day coast-to-coast safari linking Ngutuni Sanctuary, Taita Hills, Amboseli, Tsavo West, and Tsavo East, with a different landscape and wildlife experience each day.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1864, 2064, 2264] },
          { travelers: 4, prices: [1405, 1605, 1805] },
          { travelers: 6, prices: [1251, 1451, 1651] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2164, 2364, 2564] },
          { travelers: 4, prices: [1555, 1755, 1955] },
          { travelers: 6, prices: [1351, 1551, 1751] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Ngutuni Sanctuary',
        description:
          'Travel from the coast to Ngutuni Sanctuary, enjoying a game drive en route to Ngutuni Safari Lodge. After lunch and a rest, explore the sanctuary in the afternoon in search of elephants, lions, buffalo, giraffes, and other wildlife.',
        accommodation: 'Ngutuni Safari Lodge',
      },
      {
        day: 2,
        title: 'Taita Hills Wildlife Sanctuary',
        description:
          'After breakfast, travel to Taita Hills Sanctuary and game-drive en route to Sarova Salt Lick Lodge. Explore the sanctuary, known for its mammals and birdlife, then relax at the lodge beside the wildlife waterholes.',
        accommodation: 'Sarova Salt Lick Game Lodge',
      },
      {
        day: 3,
        title: 'Amboseli National Park',
        description:
          'Drive to Amboseli with game viewing on the way. After lunch at the lodge, take an afternoon game drive for elephants, big cats, and birdlife.',
        accommodation: 'Ol Tukai Lodge',
      },
      {
        day: 4,
        title: 'Amboseli to Tsavo West',
        description:
          'Take an early drive for views of Mount Kilimanjaro, return for breakfast, then travel to Tsavo West. Visit Mzima Springs and look for hippos, crocodiles, elephants, rhinos, and other wildlife before an afternoon game drive.',
        accommodation: 'Kilaguni Serena Safari Lodge',
      },
      {
        day: 5,
        title: 'Tsavo West to Tsavo East',
        description:
          'After an early game drive and breakfast, travel to Tsavo East with game viewing en route to Ashnil Aruba Lodge. Explore the park’s red-elephant country, Lugard’s Falls, Aruba Dam, and its abundant birdlife.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 6,
        title: 'Return to the coast',
        description:
          'Enjoy an early morning game drive, return to camp for breakfast, then check out and game-drive out of the park on the way to Mombasa. Drop-off is at your hotel or the airport.',
      },
    ],
  },
  {
    title: 'Tsavo East Express Safari',
    days: '1 day',
    place: 'Tsavo East',
    image: `${media}/2025/11/elephant-heard-grazing-edition-650x450.webp`,
    imageAlt: 'An elephant herd grazing in Tsavo East',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $170 per person',
    url: 'https://www.frenzyadventures.com/tour/1-day-tsavo-east-express-safari/',
    summary:
      'A full-day trip from the coast to Tsavo East, with morning and afternoon game drives, lunch at Ashnil Aruba Lodge, and a return to your beach hotel in the evening.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        rates: [
          { travelers: 2, prices: [230] },
          { travelers: 4, prices: [200] },
          { travelers: 6, prices: [170] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        rates: [
          { travelers: 2, prices: [305] },
          { travelers: 4, prices: [238] },
          { travelers: 6, prices: [195] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Tsavo East day safari',
        description:
          'Depart at 5:00 am and reach Tsavo East around 9:00 am for a morning game drive until 1:00 pm. Stop for lunch at Ashnil Aruba Lodge, then enjoy an afternoon drive until about 3:00 pm before returning to your beach hotel, arriving in the evening.',
      },
    ],
  },
  {
    title: 'Salt Lick Lodge & Satao Camp',
    days: '3 days',
    place: 'Tsavo',
    image: `${media}/2025/11/Sarova-Salt-Lick-Game-Lodge-Waterhole-scaled-1-650x450.webp`,
    imageAlt: 'A waterhole at Salt Lick Game Lodge',
    category: 'Road safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $695 per person',
    url: 'https://www.frenzyadventures.com/tour/3-days-salt-lick-lodge-satao-camp/',
    summary:
      'A three-day safari combining Taita Hills Wildlife Sanctuary and Tsavo East, with an overnight at the wildlife-viewing hideaway of Salt Lick Lodge and a stay at Satao Camp.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [974, 991, 1049] },
          { travelers: 4, prices: [765, 790, 840] },
          { travelers: 6, prices: [695, 720, 770] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1199, 1216, 1274] },
          { travelers: 4, prices: [878, 903, 953] },
          { travelers: 6, prices: [770, 795, 845] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Taita Hills and Salt Lick Lodge',
        description:
          'Depart at 6:00 am for Taita Hills and arrive at the lodge for lunch. Explore the sanctuary on an afternoon game drive, then visit Salt Lick’s underground tunnel and viewing bunker beside the waterhole before dinner.',
        accommodation: 'Salt Lick Lodge',
      },
      {
        day: 2,
        title: 'Taita Hills to Tsavo East',
        description:
          'Take an early game drive and breakfast, then leave Taita Hills with wildlife viewing en route to Tsavo East. Arrive at Satao Camp for lunch and head out on an afternoon game drive among elephants, buffalo, zebras, antelopes, and other wildlife.',
        accommodation: 'Satao Camp',
      },
      {
        day: 3,
        title: 'Morning drive and return',
        description:
          'Set out early to look for lions, cheetahs, hyenas, and leopards. Return to camp for breakfast, check out, and take a final game drive on the way out of the park.',
      },
    ],
  },
  {
    title: 'Tsavo East, Amboseli & Tsavo West',
    days: '4 days',
    place: 'Southern Kenya',
    image: `${media}/2025/12/leopard-650x450.jpg`,
    imageAlt: 'A leopard resting in the wild',
    category: 'Road safari',
    price: 'From $910 per person',
    url: 'https://www.frenzyadventures.com/tour/4-days-tsavo-east-amboseli-tsavo-west-national-park/',
    summary:
      'A four-day southern Kenya circuit through Tsavo East, Amboseli, and Tsavo West, featuring big-game drives, Mount Kilimanjaro views, and Mzima Springs.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1354, 1554, 1754] },
          { travelers: 4, prices: [1010, 1210, 1410] },
          { travelers: 6, prices: [910, 1110, 1310] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1554, 1754, 1954] },
          { travelers: 4, prices: [1060, 1260, 1460] },
          { travelers: 6, prices: [945, 1145, 1345] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Tsavo East National Park',
        description:
          'Leave around 7:00 am for Tsavo East and arrive at about 11:00 am for a game drive. Check in at Ashnil Aruba Lodge for lunch and a short rest, then head out again in the late afternoon before dinner.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 2,
        title: 'Tsavo East to Amboseli',
        description:
          'Take an early game drive, then travel to Amboseli with wildlife viewing en route. Check in at Oltukai Lodge for lunch and enjoy an afternoon drive among elephants, with views of Mount Kilimanjaro when weather permits.',
        accommodation: 'Oltukai Lodge',
      },
      {
        day: 3,
        title: 'Amboseli to Tsavo West',
        description:
          'After an early drive and breakfast, travel to Tsavo West. Visit Shetani Lava Flow and Mzima Springs, then check in at Kilaguni Serena Lodge and enjoy an afternoon game drive.',
        accommodation: 'Kilaguni Serena Lodge',
      },
      {
        day: 4,
        title: 'Mzima Springs and return to Mombasa',
        description:
          'Take an early game drive, have breakfast, and check out. Visit Mzima Springs, stop for lunch at Lion Hill Lodge, and continue to your hotel in Mombasa.',
      },
    ],
  },
  {
    title: 'Tsavo East, Tsavo West & Amboseli',
    days: '5 days',
    place: 'Southern Kenya',
    image: `${media}/2025/12/zebras-650x450.jpg`,
    imageAlt: 'Zebras on the open plains',
    category: 'Road safari',
    price: 'From $972 per person',
    url: 'https://www.frenzyadventures.com/tour/5-days-tsavo-east-tsavo-west-and-amboseli-safari/',
    summary:
      'A five-day round trip through Tsavo East, Amboseli, and Tsavo West, with two nights in Amboseli and time to see Mount Kilimanjaro, Shetani Lava Flow, and Mzima Springs.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1462, 1662, 1862] },
          { travelers: 4, prices: [1095, 1295, 1495] },
          { travelers: 6, prices: [972, 1172, 1372] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1712, 1912, 2112] },
          { travelers: 4, prices: [1220, 1420, 1620] },
          { travelers: 6, prices: [1057, 1257, 1457] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Tsavo East National Park',
        description:
          'Depart around 7:00 am and arrive in Tsavo East around 11:00 am for a game drive. Check in at Ashnil Aruba Lodge for lunch and a short rest, then take an afternoon drive before dinner.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 2,
        title: 'Journey to Amboseli',
        description:
          'Take an early morning game drive and breakfast, then travel to Amboseli. Check in at Sentrim Camp around lunchtime and explore the park on an afternoon drive.',
        accommodation: 'Amboseli Sentrim Camp',
      },
      {
        day: 3,
        title: 'A full day in Amboseli',
        description:
          'Enjoy morning, mid-morning, and afternoon game drives in Amboseli, with a break for meals at camp. Look for elephants, lions, cheetahs, giraffes, zebras, and the park’s rich birdlife.',
        accommodation: 'Amboseli Sentrim Camp',
      },
      {
        day: 4,
        title: 'Amboseli to Tsavo West',
        description:
          'After an early game drive and breakfast, travel to Tsavo West. Check in at Kilaguni Serena Safari Lodge for lunch, rest, and an afternoon game drive.',
        accommodation: 'Kilaguni Serena Safari Lodge',
      },
      {
        day: 5,
        title: 'Mzima Springs and return to the coast',
        description:
          'Take an early game drive and breakfast, then visit Mzima Springs to see its clear waters and look for hippos and crocodiles. Enjoy a packed lunch before leaving the park and returning to Mombasa, Diani, or Malindi.',
      },
    ],
  },
  {
    title: 'Tsavo East & Ngutuni',
    days: '3 days',
    place: 'Tsavo',
    image: `${media}/2025/11/Ngutuni-Wildlife-Sanctuary-650x450.webp`,
    imageAlt: 'Wildlife at Ngutuni Sanctuary',
    category: 'Road safari',
    price: 'From $567 per person',
    url: 'https://www.frenzyadventures.com/tour/3-days-tsavo-east-and-ngutuni/',
    summary:
      'A three-day safari from Mombasa combining game drives in Ngutuni Sanctuary and Tsavo East, including Lugard’s Falls and an overnight base at Ngutuni Lodge.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [974, 991, 1049] },
          { travelers: 4, prices: [765, 790, 840] },
          { travelers: 6, prices: [695, 720, 770] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [833, 863, 893] },
          { travelers: 4, prices: [624, 654, 684] },
          { travelers: 6, prices: [567, 597, 627] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [794, 824, 854] },
          { travelers: 4, prices: [585, 615, 645] },
          { travelers: 6, prices: [675, 705, 575] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Ngutuni Wildlife Sanctuary',
        description:
          'Depart Mombasa at 6:00 am and reach Ngutuni around 10:30 am. Take a sanctuary game drive before lunch, then explore again in the afternoon around the waterhole and surrounding wildlife areas.',
        accommodation: 'Ngutuni Lodge',
      },
      {
        day: 2,
        title: 'Full-day Tsavo East safari',
        description:
          'After breakfast, take a full-day game drive through Tsavo East with picnic lunch. Visit Lugard’s Falls along the Galana River and explore the Voi circuit and Kanderi Swamp before returning to the lodge.',
        accommodation: 'Ngutuni Lodge',
      },
      {
        day: 3,
        title: 'Morning drive and return to Mombasa',
        description:
          'Enjoy an early game drive from 6:30 to 8:30 am, return for breakfast, and check out. Travel back to Mombasa with game viewing on the way out of the park.',
      },
    ],
  },
  {
    title: 'Mombasa to Maasai Mara by Air',
    days: '3 days',
    place: 'Maasai Mara',
    image: `${media}/2025/12/leopard-650x450.jpg`,
    imageAlt: 'A leopard in the Maasai Mara',
    category: 'Air safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $920 per person',
    url: 'https://www.frenzyadventures.com/tour/3-days-mombasa-masai-mara-by-air/',
    summary:
      'A three-day fly-in safari from Mombasa to the Maasai Mara, with afternoon and full-day game drives and accommodation options across three lodge categories.',
    pricingOptions: buildPricingOptions([
      {
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1090, 1150, 1460] },
          { travelers: 4, prices: [980, 1040, 1360] },
          { travelers: 6, prices: [950, 1010, 1320] },
        ],
      },
      {
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1080, 1110, 1350] },
          { travelers: 4, prices: [970, 1090, 1250] },
          { travelers: 6, prices: [930, 960, 1210] },
        ],
      },
      {
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1070, 1090, 1220] },
          { travelers: 4, prices: [960, 980, 1110] },
          { travelers: 6, prices: [920, 940, 1070] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Fly from Mombasa to the Maasai Mara',
        description:
          'Travel from your hotel or the airport to the Mara flight, then transfer from the airstrip to your lodge with game viewing en route. After lunch, take an afternoon drive in search of the Big Five and other wildlife.',
      },
      {
        day: 2,
        title: 'Full day in the Mara',
        description:
          'Choose an optional hot-air balloon safari at extra cost or take an early game drive. Return for breakfast, continue with mid-morning and afternoon game drives, and return to camp for dinner.',
      },
      {
        day: 3,
        title: 'Morning game drive and return flight',
        description:
          'After breakfast, enjoy a morning game drive and return to the lodge for lunch. Check out and transfer to the airstrip with game viewing en route for your flight back.',
      },
    ],
  },
  {
    title: 'Mombasa to Maasai Mara by Air',
    days: '2 days',
    place: 'Maasai Mara',
    image: `${media}/2025/11/Air-Safari-650x450.webp`,
    imageAlt: 'A small aircraft ready for an air safari',
    category: 'Air safari',
    startingPoint: 'Mombasa & Diani',
    price: 'From $710 per person',
    url: 'https://www.frenzyadventures.com/tour/2-days-mombasa-masai-mara-by-air/',
    summary:
      'A two-day fly-in safari from Ukunda to the Maasai Mara, with a game drive on arrival, a dawn wildlife drive, and a return flight to the coast.',
    pricingOptions: buildPricingOptions([
      {
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [840, 920, 1060] },
          { travelers: 4, prices: [760, 840, 980] },
          { travelers: 6, prices: [710, 810, 950] },
        ],
      },
      {
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [870, 890, 1010] },
          { travelers: 4, prices: [790, 810, 930] },
          { travelers: 6, prices: [760, 780, 900] },
        ],
      },
      {
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [870, 880, 930] },
          { travelers: 4, prices: [790, 800, 850] },
          { travelers: 6, prices: [760, 770, 820] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Fly from Ukunda to the Maasai Mara',
        description:
          'Fly from Ukunda Airport to the Mara and transfer to your lodge with a game drive en route. After lunch, explore the reserve in search of wildebeest, the Big Five, hippos, crocodiles, and birdlife.',
      },
      {
        day: 2,
        title: 'Early safari and return to Ukunda',
        description:
          'Take an early morning game drive and bush breakfast, then continue wildlife viewing until lunchtime. Return to camp for lunch, check out, and transfer to the airstrip for your scheduled flight back to Ukunda.',
      },
    ],
  },
  {
    title: 'Nairobi to Maasai Mara by Air',
    days: '3 days',
    place: 'Maasai Mara',
    image: `${media}/2025/11/mara-morning-baloon-and-elephants-650x450.webp`,
    imageAlt: 'A hot-air balloon above Maasai Mara at sunrise',
    category: 'Air safari',
    startingPoint: 'Nairobi',
    price: 'From $770 per person',
    url: 'https://www.frenzyadventures.com/tour/3-days-nairobi-masai-mara-by-air/',
    summary:
      'A three-day fly-in safari from Nairobi Wilson Airport to the Maasai Mara, with game drives on the plains and a full day exploring the Mara River area.',
    pricingOptions: buildPricingOptions([
      {
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [940, 1000, 1330] },
          { travelers: 4, prices: [840, 880, 1210] },
          { travelers: 6, prices: [790, 860, 1190] },
        ],
      },
      {
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [940, 1030, 1230] },
          { travelers: 4, prices: [820, 910, 1120] },
          { travelers: 6, prices: [800, 890, 1090] },
        ],
      },
      {
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [890, 970, 1060] },
          { travelers: 4, prices: [790, 850, 910] },
          { travelers: 6, prices: [770, 830, 890] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Fly from Nairobi to the Mara',
        description:
          'Depart Wilson Airport for the Maasai Mara. Transfer from the airstrip to your lodge with game viewing en route, check in for lunch, then take an afternoon drive across the reserve.',
      },
      {
        day: 2,
        title: 'Full-day Maasai Mara safari',
        description:
          'After breakfast, explore the Mara River area on a full-day game drive in search of hippos, crocodiles, the Big Five, the wildebeest migration, and resident birdlife. Enjoy a picnic lunch by the river.',
      },
      {
        day: 3,
        title: 'Morning drive and flight to Nairobi',
        description:
          'Take an early game drive, return to the lodge for breakfast, then check out and transfer to the airstrip for your scheduled flight to Wilson Airport.',
      },
    ],
  },
  {
    title: 'Maasai Mara by Air',
    days: '4 days',
    place: 'Maasai Mara',
    image: `${media}/2025/11/maasai-mara-2-650x450.webp`,
    imageAlt: 'The Maasai Mara seen from above',
    category: 'Air safari',
    startingPoint: 'Nairobi',
    price: 'Price on request',
    url: 'https://www.frenzyadventures.com/tour/4-days-masai-mara-by-air/',
  },
  {
    title: 'Nairobi to Maasai Mara by Air',
    days: '2 days',
    place: 'Maasai Mara',
    image: `${media}/2025/11/lions-sleeping-near-elephant-650x450.webp`,
    imageAlt: 'Lions resting near an elephant in the Mara',
    category: 'Air safari',
    startingPoint: 'Nairobi',
    price: 'Price on request',
    url: 'https://www.frenzyadventures.com/tour/2-days-nairobi-masai-mara-by-air/',
  },
  {
    title: 'Amboseli National Park',
    days: '3 days',
    place: 'Amboseli',
    image: `${media}/2025/11/amboseli-national-2-650x450.webp`,
    imageAlt: 'Wildlife in Amboseli National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    price: 'From $567 per person',
    url: 'https://www.frenzyadventures.com/tour/experience-the-tour-of-the-most-adventurous-activities/',
    summary:
      'A three-day Amboseli safari with game drives beneath Mount Kilimanjaro, an overnight stay in the park, and chances to see elephants, big cats, and abundant birdlife.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [974, 991, 1049] },
          { travelers: 4, prices: [765, 790, 840] },
          { travelers: 6, prices: [695, 720, 770] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [833, 863, 893] },
          { travelers: 4, prices: [624, 654, 684] },
          { travelers: 6, prices: [567, 597, 627] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [794, 824, 854] },
          { travelers: 4, prices: [585, 615, 645] },
          { travelers: 6, prices: [675, 705, 575] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1124, 1141, 1199] },
          { travelers: 4, prices: [840, 865, 915] },
          { travelers: 6, prices: [745, 770, 820] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [983, 1013, 1043] },
          { travelers: 4, prices: [699, 729, 759] },
          { travelers: 6, prices: [617, 647, 677] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [944, 974, 1004] },
          { travelers: 4, prices: [660, 690, 720] },
          { travelers: 6, prices: [725, 755, 625] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Amboseli',
        description:
          'Travel from your hotel or the airport to Amboseli, enjoying game viewing en route to your lodge. After lunch, take an afternoon drive for elephants, lions, cheetahs, gazelles, wildebeest, buffalo, and views of Mount Kilimanjaro.',
      },
      {
        day: 2,
        title: 'Full day in Amboseli',
        description:
          'Start with an early game drive and return to camp for breakfast. Later, explore the park again, including its swamps and observation points, with time for an afternoon drive.',
      },
      {
        day: 3,
        title: 'Morning drive and return to Nairobi',
        description:
          'An optional game drive is available before breakfast. Check out after breakfast and game-drive out of the park on the way to Nairobi, arriving in the afternoon for hotel or airport drop-off.',
      },
    ],
  },
  {
    title: 'Tsavo & Amboseli National Parks',
    days: '4 days',
    place: 'Southern Kenya',
    image: `${media}/2025/11/amboseli-national-park-650x450.webp`,
    imageAlt: 'The open plains of Amboseli National Park',
    category: 'Road safari',
    price: 'From $910 per person',
    url: 'https://www.frenzyadventures.com/tour/4-days-tsavo-east-tsavo-west-and-amboseli-national-park-safari/',
    summary:
      'A four-day safari through Tsavo East, Amboseli, and Tsavo West, featuring red-elephant country, Kilimanjaro views, and the springs and lava landscapes of Tsavo West.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1354, 1554, 1754] },
          { travelers: 4, prices: [1010, 1210, 1410] },
          { travelers: 6, prices: [910, 1110, 1310] },
        ],
      },
      {
        vehicle: 'Land Cruiser 4x4',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'High Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [1554, 1754, 1954] },
          { travelers: 4, prices: [1060, 1260, 1460] },
          { travelers: 6, prices: [945, 1145, 1345] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Tsavo East National Park',
        description:
          'Depart around 7:00 am and reach Tsavo East around 11:00 am for a game drive. Check in at Ashnil Aruba Lodge for lunch and a short rest, then head out on an afternoon drive before dinner.',
        accommodation: 'Ashnil Aruba Lodge',
      },
      {
        day: 2,
        title: 'Tsavo East to Amboseli',
        description:
          'Take an early game drive, then travel to Amboseli with game viewing en route. Check in at Sentrim Camp for lunch and enjoy an afternoon drive in search of the Big Five and, weather permitting, Mount Kilimanjaro.',
        accommodation: 'Amboseli Sentrim Camp',
      },
      {
        day: 3,
        title: 'Amboseli to Tsavo West',
        description:
          'After an early game drive and breakfast, travel to Tsavo West. Check in at Kilaguni Serena Safari Lodge for lunch and take an afternoon game drive.',
        accommodation: 'Kilaguni Serena Safari Lodge',
      },
      {
        day: 4,
        title: 'Mzima Springs and return to the coast',
        description:
          'Enjoy an early game drive and breakfast, then check out and visit Mzima Springs. Stop for lunch at Lion Hills Lodge before returning to Mombasa, Diani, or Malindi.',
      },
    ],
  },
  {
    title: 'The Grand Kenya Safari',
    days: '10 days',
    place: 'Kenya',
    image: `${media}/2026/06/Tsavo-Elephant-650x450.webp`,
    imageAlt: 'An elephant on a Kenya safari',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    price: 'From $2,263 per person',
    url: 'https://www.frenzyadventures.com/tour/adventure-art-architecture-and-mediterranean/',
    summary:
      'A ten-day circuit of Tsavo West, Tsavo East, Taita Hills, Amboseli, Lake Naivasha, Lake Nakuru, and the Maasai Mara, ending in Nairobi.',
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Safari Van',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3428, 3766, 4518] },
          { travelers: 4, prices: [2942, 3280, 4025] },
          { travelers: 6, prices: [2777, 3121, 3861] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3064, 3246, 3409] },
          { travelers: 4, prices: [2572, 2757, 2923] },
          { travelers: 6, prices: [2408, 2596, 2757] },
        ],
      },
      {
        vehicle: 'Safari Van',
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [2908, 3019, 3090] },
          { travelers: 4, prices: [2419, 2526, 2604] },
          { travelers: 6, prices: [2263, 2369, 2445] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'High level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3778, 4116, 4868] },
          { travelers: 4, prices: [3117, 3455, 4200] },
          { travelers: 6, prices: [2894, 3238, 3978] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'Standard level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3414, 3596, 3759] },
          { travelers: 4, prices: [2747, 2932, 3098] },
          { travelers: 6, prices: [2525, 2713, 2874] },
        ],
      },
      {
        vehicle: 'Land Cruiser',
        accommodation: 'Mid level accommodation',
        seasons: ['Low Season', 'Mid Season', 'Peak Season'],
        rates: [
          { travelers: 2, prices: [3258, 3369, 3440] },
          { travelers: 4, prices: [2594, 2701, 2779] },
          { travelers: 6, prices: [2380, 2486, 2562] },
        ],
      },
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Tsavo West National Park',
        description:
          'Travel to Tsavo West and game-drive en route to Kilaguni Serena Lodge. After lunch, visit Mzima Springs with a ranger and look for hippos and crocodiles before an afternoon game drive.',
        accommodation: 'Kilaguni Serena Lodge',
      },
      {
        day: 2,
        title: 'Tsavo West to Tsavo East',
        description:
          'After an early breakfast, travel to Tsavo East and explore the park for elephants, giraffes, zebras, and other wildlife. Check in for lunch, then take an afternoon game drive.',
        accommodation: 'Ashnil Aruba Game Lodge',
      },
      {
        day: 3,
        title: 'Full day in Tsavo East',
        description:
          'Enjoy an early game drive and visit Lugard’s Falls, then return to the lodge for breakfast and a rest. After lunch, head out for an afternoon drive to look for wildlife and birds.',
        accommodation: 'Ashnil Aruba Game Lodge',
      },
      {
        day: 4,
        title: 'Taita Hills Wildlife Sanctuary',
        description:
          'Travel to Taita Hills, with lunch at Sarova Salt Lick Lodge. Take a guided nature walk and an evening game drive to look for wildlife in the sanctuary.',
        accommodation: 'Sarova Salt Lick Lodge',
      },
      {
        day: 5,
        title: 'Taita Hills to Amboseli',
        description:
          'After breakfast, drive to Amboseli with wildlife viewing on the way to Ol Tukai Lodge. Enjoy lunch and an afternoon game drive beneath Mount Kilimanjaro.',
        accommodation: 'Ol Tukai Lodge',
      },
      {
        day: 6,
        title: 'Amboseli to Lake Naivasha',
        description:
          'Travel toward Lake Naivasha via Nairobi, stopping for lunch in the city. Continue to Naivasha and game-drive en route to the lodge.',
        accommodation: 'Naivasha Sopa Lodge',
      },
      {
        day: 7,
        title: 'Lake Nakuru National Park',
        description:
          'Drive to Lake Nakuru, known for flamingos, rhinos, and diverse birdlife. Explore the park and look for lions, hippos, waterbucks, zebras, and leopards.',
        accommodation: 'Sarova Lion Hill Lodge',
      },
      {
        day: 8,
        title: 'Into the Maasai Mara',
        description:
          'Travel through the Great Rift Valley and Loita Plains to the Maasai Mara. Arrive in time for lunch, then take an afternoon game drive.',
        accommodation: 'Ashnil Mara Camp',
      },
      {
        day: 9,
        title: 'Full-day Maasai Mara safari',
        description:
          'Explore the reserve and Mara River on a full-day game drive in search of hippos, crocodiles, the Big Five, and seasonal wildebeest migration. Enjoy a picnic lunch by the river.',
        accommodation: 'Ashnil Mara Camp',
      },
      {
        day: 10,
        title: 'Return to Nairobi',
        description:
          'After breakfast, check out and game-drive out of the reserve before travelling to Nairobi for drop-off at your hotel.',
      },
    ],
  },
  {
    title: 'Nairobi to Maasai Mara via Aberdare & Samburu',
    days: '8 days',
    place: 'Aberdare, Samburu, Sweetwaters, Lake Nakuru & Maasai Mara',
    image: `${media}/2024/02/Aberdare_Park_entrance-650x450.jpg`,
    imageAlt: 'Entrance to Aberdare National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    price: 'From $2,263 per person',
    url: 'https://www.frenzyadventures.com/tour/embark-tranquility-adventure-and-spiritual-2/',
    summary:
      'An eight-day safari from Nairobi through Aberdare, Samburu, Sweetwaters, Lake Nakuru, and the Maasai Mara.',
  },
  sourceSafari({
    slug: '3-day-masai-mara-private-road-safari',
    title: '3-Day Masai Mara Private Safari from Nairobi',
    days: '3 days',
    place: 'Masai Mara',
    image: `${media}/2025/11/maasai-mara-2-650x450.webp`,
    imageAlt: 'The Maasai Mara seen from above',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    price: 'From $475 per person',
    route: 'Nairobi → Masai Mara National Reserve → Nairobi',
    vehicle: 'Customized 4×4 pop-top Toyota Land Cruiser Jeep',
    summary:
      'A three-day private road safari from Nairobi to the Masai Mara, with two nights in selected accommodation, game drives across the reserve, and return to Nairobi.',
    detailSections: [
      {
        heading: 'Private three-day Masai Mara safari',
        paragraphs: [
          'Explore the world-famous Masai Mara National Reserve on a private three-day safari from Nairobi. Travel through Kenya’s countryside, stop to admire the Great Rift Valley, and continue through Maasai country to the reserve. The safari includes two nights in your selected lodge or tented camp and private game drives with a dedicated driver-guide.',
          'The Masai Mara is renowned for the Big Five—elephant, lion, leopard, rhinoceros, and Cape buffalo—as well as cheetahs, zebras, wildebeest, giraffes, hyenas, and numerous bird species. Wildlife sightings and seasonal events are not guaranteed.',
        ],
      },
      {
        heading: 'Your private safari vehicle',
        paragraphs: [
          'Explore the reserve in a customized Frenzy Adventures 4×4 pop-top Land Cruiser Jeep, designed for elevated game viewing. Amenities include a portable fridge or cooler box, four pairs of binoculars, long-range high-frequency radio, sandbags, 4G/LTE Wi-Fi, AC 230V power outlets, a first-aid kit, safari guidebooks, and side steps. Baby seats are available on request. An experienced, multilingual safari driver-guide hosts your journey; English or another language can be arranged.',
        ],
      },
      {
        heading: 'Optional Mara experiences',
        paragraphs: [
          'Optional activities include a Maasai village visit and a hot-air balloon safari. The supplied village visit fee is USD 20 per person, payable to the village chief. The supplied balloon rate is USD 420 per person; advance enquiry and arrangement are required. These activities are not included in the safari price.',
          'The Great Migration is generally associated with July to October in the Mara ecosystem. Wildlife movements and river crossings are seasonal and cannot be guaranteed.',
        ],
      },
      {
        heading: 'Accommodation and reserve access',
        paragraphs: [
          'Accommodation is selected from Comfort, Luxury, or Superior Luxury options and is subject to availability. Neptune Mara Rianta Luxury Camp is in Mara North Conservancy; the supplied package information states that game drives are conducted in the main Masai Mara Reserve, not Mara North Conservancy.',
        ],
      },
    ],
    highlights: [
      'Three days of private safari exploration in the Masai Mara.',
      'Two nights in selected Comfort, Luxury, or Superior Luxury accommodation.',
      'Private game drives in a customized 4×4 pop-top Land Cruiser Jeep.',
      'Opportunities to search for the Big Five and other African wildlife.',
      'A scenic drive through the Great Rift Valley.',
      'Optional Maasai village visit and hot-air balloon safari.',
      'Dedicated English-speaking or other-language driver-guide, subject to arrangement.',
    ],
    activities: [
      'Private game drives in the Masai Mara National Reserve.',
      'Optional Maasai village visit; the supplied fee is USD 20 per person.',
      'Optional hot-air balloon safari; the supplied rate is USD 420 per person.',
      'Scenic Great Rift Valley viewpoint stop during the Nairobi road transfer.',
    ],
    accommodationOptions: [
      {
        level: 'Comfort',
        properties: [
          { area: 'Main Mara Reserve', name: 'Mara Simba Lodge – Lodge Rooms' },
          { area: 'Main Mara Reserve', name: 'Mara Leisure Camp' },
          { area: 'Main Mara Reserve', name: 'PrideInn Mara Camp' },
          { area: 'Main Mara Reserve', name: 'Osero Camp' },
        ],
      },
      {
        level: 'Luxury',
        properties: [
          { area: 'Main Mara Reserve', name: 'Mara Simba – Tent Rooms' },
          { area: 'Mara Triangle Conservancy', name: 'Mara Serena Safari Lodge' },
          { area: 'Main Mara Reserve', name: 'Ashnil Mara Camp' },
          { area: 'Main Mara Reserve', name: 'Mara Eden Safari Camp' },
        ],
      },
      {
        level: 'Superior Luxury',
        properties: [
          { area: 'Mara North Conservancy', name: 'Neptune Mara Rianta Luxury Camp' },
          { area: 'Masai Mara Main Reserve', name: 'Entim Mara Camp' },
          { area: 'Main Mara Reserve', name: 'Fairmont Mara Safari Club' },
          { area: 'Main Mara Reserve', name: 'Mara Crossings Camp' },
        ],
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Nairobi – Masai Mara National Reserve',
        description:
          'Approximate distance: 265 km. Estimated driving time: 5 hours. Meal plan: lunch and dinner. Pickup from your Nairobi hotel, residence, or airport is at approximately 07:30. Travel by private 4×4 Land Cruiser Jeep through local farming communities and the scenic Great Rift Valley region. Stop to admire the escarpment before descending into the valley and continuing through Maasai country. Arrive in the Masai Mara around lunchtime and eat at your selected accommodation. After lunch, take your first afternoon game drive across the reserve’s open grasslands and rolling landscapes. Overnight at your selected Comfort, Luxury, or Superior Luxury lodge or tented camp.',
        accommodation: 'Selected Comfort, Luxury, or Superior Luxury lodge or tented camp',
      },
      {
        day: 2,
        title: 'Full-day Masai Mara safari',
        description:
          'Meal plan: breakfast, lunch, and dinner. Spend a full day exploring the reserve with game drives in your private safari vehicle. Set out early to search for wildlife across golden grasslands and acacia-dotted plains, including the Big Five, cheetahs, zebras, wildebeest, giraffes, hyenas, and birdlife. During the Great Migration season, generally associated with July to October, migrating wildebeest and zebras may be present in the Mara ecosystem; wildlife movements and river crossings are not guaranteed. Optional activities are a Maasai village visit (supplied fee: USD 20 per person, payable to the village chief) and a hot-air balloon safari (supplied rate: USD 420 per person; arrange in advance). Return to your accommodation for dinner and the second overnight stay.',
        accommodation: 'Selected Comfort, Luxury, or Superior Luxury lodge or tented camp',
      },
      {
        day: 3,
        title: 'Masai Mara – Nairobi',
        description:
          'Approximate distance: 265 km. Estimated driving time: 5 hours. Meal plan: breakfast and lunch. Begin with an early-morning game drive for another opportunity to explore the reserve and look for wildlife. After the morning safari, start the journey back to Nairobi and enjoy lunch along the way. Arrive in Nairobi in the late afternoon for drop-off at your hotel, residence, or airport. Ask about onward travel arrangements to the coast or other destinations.',
      },
    ],
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Private 4×4 pop-top Land Cruiser Jeep',
        accommodation: 'Comfort',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [720, 785, 650] },
          { travelers: 4, prices: [590, 650, 515] },
          { travelers: 6, prices: [535, 610, 475] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Land Cruiser Jeep',
        accommodation: 'Luxury',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [825, 1040, 670] },
          { travelers: 4, prices: [690, 895, 535] },
          { travelers: 6, prices: [650, 855, 495] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Land Cruiser Jeep',
        accommodation: 'Superior Luxury',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [925, 1200, 870] },
          { travelers: 4, prices: [790, 1055, 735] },
          { travelers: 6, prices: [750, 1015, 695] },
        ],
      },
    ]),
    pricingLabel: 'Masai Mara seasonal safari prices',
    pricingNotes: [
      'Supplied rates are in USD per person for a private 4×4 pop-top safari Jeep and double/twin en-suite accommodation. The source refers to 2024 park-fee adjustments; confirm the latest rates and park fees when booking.',
      'Listed periods: High Season, 3 January–31 March and 16 October–22 December; Peak Season, 1 July–15 October and 23 December–2 January; Low Season, 1 April–30 June.',
      'Single-room supplements: High Season, Comfort USD 90, Luxury USD 100, Superior Luxury USD 110; Peak Season, Comfort USD 90, Luxury USD 140, Superior Luxury USD 200. No low-season supplement was specified.',
      'A festive-season supplement is listed for selected hotels from 22 December to 2 January: Comfort USD 25, Luxury USD 30, and Superior Luxury USD 40 per person per night. Confirm which properties apply it.',
      'For 3 travellers, the per-person rate is 6% lower than the 2-person rate. For 5 travellers, it is 3% lower than the 4-person rate. For a solo traveller, add 50% to the applicable 2-person rate.',
      'Children below 3 years are listed as free. Children aged 3–12 are listed at 75% of the adult rate; confirm any additional child discounts when booking.',
      'Optional Maasai village visit: USD 20 per person, payable to the village chief. Optional hot-air balloon safari: USD 420 per person; advance enquiry and arrangement are required.',
    ],
    inclusions: [
      'Nairobi airport, hotel, or residence pickup and drop-off.',
      'Private safari transport in a customized pop-top 4WD Toyota Land Cruiser Jeep.',
      'Services of an experienced English-speaking or other-language safari driver-guide, subject to arrangement.',
      'Two nights in selected Comfort, Luxury, or Superior Luxury accommodation.',
      'Masai Mara National Reserve entrance fees.',
      'Game-viewing drives.',
      'Meals as specified in the itinerary.',
      'Bottled drinking water in the safari vehicle.',
      'Flying Doctors emergency medical evacuation and rescue cover.',
      'Government taxes and local levies.',
    ],
    exclusions: [
      'Bottled drinks and soft drinks.',
      'Personal expenses.',
      'Tips and gratuities.',
      'Optional Maasai village visit.',
      'Optional hot-air balloon safari.',
      'Any other services not specifically listed under inclusions.',
    ],
  }),
  sourceSafari({
    slug: '3-day-tsavo-east-amboseli-wildlife-safari',
    title: '3-Day Tsavo East & Amboseli Wildlife Safari from Nairobi',
    days: '3 days',
    place: 'Tsavo East & Amboseli',
    image: `${media}/2025/11/elephant-heard-grazing-edition-650x450.webp`,
    imageAlt: 'An elephant herd grazing in Tsavo East',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    price: 'From $380 per person',
    route: 'Nairobi → Tsavo East National Park → Amboseli National Park → Nairobi',
    vehicle: 'Customized pop-top 4×4 Toyota Land Cruiser Jeep',
    summary:
      'A private three-day, two-night Nairobi safari combining game drives in Tsavo East and Amboseli, red elephants, Amboseli elephant herds, and views of Mount Kilimanjaro when weather permits.',
    detailSections: [
      {
        heading: 'Safari overview',
        paragraphs: [
          'Discover Tsavo East National Park and Amboseli National Park on a private three-day safari from Nairobi. The journey begins and ends in Nairobi, with pickup from your hotel, residence, or Jomo Kenyatta International Airport. Enjoy one overnight stay in each park, game drives, meals, park fees, and a private driver-guide.',
          'Tsavo East is known for expansive red-earth landscapes and red elephants, with wildlife-viewing stops such as Aruba Dam and Mudanda Rock. Amboseli is celebrated for its elephant herds, wetlands, wildlife-rich plains, and views of Mount Kilimanjaro when weather conditions permit. Accommodation categories are Economy, Comfort, and Luxury, subject to availability and confirmation.',
        ],
      },
      {
        heading: 'Your private safari vehicle',
        paragraphs: [
          'Travel in a customized Frenzy Adventures pop-top 4×4 Toyota Land Cruiser Jeep, designed for comfortable wildlife viewing. Vehicle features include a portable fridge or cooler box, four pairs of binoculars, long-range high-frequency radio, sandbags, 4G/LTE broadband Wi-Fi, AC 230V power outlets, a first-aid kit, safari guidebooks, and side steps. Baby seats are available on request. An experienced English-speaking or other-language driver-guide accompanies you, subject to arrangement.',
        ],
      },
      {
        heading: 'Wildlife and park experiences',
        paragraphs: [
          'In Tsavo East, look out for elephants, lions, leopards, buffaloes, cheetahs, giraffes, antelopes, warthogs, ostriches, baboons, and birdlife. The park’s elephants can appear red from bathing and rolling in its reddish soil. Aruba Dam and Mudanda Rock are notable wildlife-viewing areas, subject to the day’s route and park conditions.',
          'In Amboseli, encounter elephant herds and explore swamps and wetlands that attract elephants, buffaloes, hippos, and waterbirds such as pelicans, kingfishers, egrets, and herons. Mount Kilimanjaro views depend on weather conditions. The source also describes the landscapes and cultural heritage of the Maasai community.',
        ],
      },
      {
        heading: 'Other listed Amboseli accommodation options',
        paragraphs: [
          'The supplied information also lists Ol Tukai Lodge, Amboseli Serena Safari Lodge, Tortilis Camp, Elerai Camp, Tawi Lodge, Kilima Safari Camp – Milima Tents, Kibo Safari Camp, and Tulia Amboseli Safari Camp. It does not assign these properties to a specific accommodation category; confirm their category, availability, and any supplement with your tour consultant.',
        ],
      },
    ],
    highlights: [
      'Three days and two nights on a private Nairobi-to-Nairobi safari.',
      'Game drives in Tsavo East and Amboseli National Parks.',
      'Look for Tsavo’s distinctive red elephants, the Big Five, and other wildlife.',
      'Visit Aruba Dam and Mudanda Rock when the route and park conditions allow.',
      'See Amboseli’s elephant herds, wetlands, and waterbirds.',
      'Views of Mount Kilimanjaro when weather conditions are favourable.',
      'Optional Maasai village visit for the supplied fee of US$20 per person.',
    ],
    activities: [
      'Game-viewing drives in Tsavo East National Park.',
      'Game-viewing drives in Amboseli National Park.',
      'Wildlife and bird watching across savannah, wetlands, and plains.',
      'Optional Maasai village visit arranged through your driver-guide; supplied cost US$20 per person.',
    ],
    accommodationOptions: [
      {
        level: 'Luxury',
        properties: [
          { area: 'Tsavo East', name: 'Satao Camp' },
          { area: 'Tsavo East', name: 'Ashnil Aruba Tents' },
        ],
      },
      {
        level: 'Comfort',
        properties: [
          { area: 'Tsavo East', name: 'Ashnil Aruba Lodge' },
          { area: 'Tsavo East', name: 'Sentrim Tsavo Camp' },
          { area: 'Tsavo East', name: 'Voi Wildlife Lodge' },
          { area: 'Tsavo East', name: 'Galana Crocodile Camp' },
          { area: 'Tsavo East', name: 'Ngutuni Safari Lodge' },
        ],
      },
      {
        level: 'Economy',
        properties: [
          { area: 'Tsavo East', name: 'Voi Safari Lodge' },
          { area: 'Amboseli', name: 'AA Lodge / Camp' },
          { area: 'Amboseli', name: 'Sentrim Amboseli Camp' },
        ],
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Nairobi – Tsavo East National Park',
        description:
          'Distance: approximately 320 km. Driving time: approximately 5 hours. Meal plan: breakfast, lunch, and dinner. Your private driver-guide collects you from your Nairobi hotel, residence, or airport at approximately 06:00. Travel along the Nairobi–Mombasa Highway in your private 4×4 Land Cruiser Jeep. Spend the day exploring Tsavo East’s expansive grasslands and savannah on game drives. Look for elephants, lions, leopards, buffaloes, giraffes, zebras, antelopes, and other wildlife, including the park’s distinctive red elephants. Visit Aruba Dam and Mudanda Rock as permitted by the day’s route and park conditions. Check in at your selected safari lodge or tented camp for dinner and overnight.',
        accommodation: 'Selected safari lodge or tented camp in Tsavo East',
      },
      {
        day: 2,
        title: 'Tsavo East – Amboseli National Park',
        description:
          'Distance: approximately 300 km. Driving time: approximately 6 hours. Meal plan: breakfast, lunch, and dinner. Begin with an early-morning game drive in Tsavo East, then return to your accommodation for breakfast and another opportunity to explore the park. Travel to Amboseli National Park. Explore its wetlands, open plains, and elephant habitats on game drives, looking for elephants, buffaloes, hippos, giraffes, zebras, and waterbirds such as pelicans, kingfishers, egrets, and herons. When weather conditions are clear, enjoy views of Mount Kilimanjaro. Continue to your selected lodge or tented camp for dinner and overnight.',
        accommodation: 'Selected lodge or tented camp in Amboseli',
      },
      {
        day: 3,
        title: 'Amboseli National Park – Nairobi',
        description:
          'Distance: approximately 250 km. Driving time: approximately 4 hours. Estimated Nairobi arrival: around 16:30. Meal plan: breakfast and lunch. Start with an early-morning game drive to experience Amboseli’s wildlife and landscapes in the cooler morning hours. Look for elephants and other wildlife, with Mount Kilimanjaro as a backdrop when weather permits. Return to your accommodation for breakfast before an additional mid-morning game drive. After lunch, travel back to Nairobi for drop-off at your hotel, residence, or airport.',
      },
    ],
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Private 4×4 pop-top Toyota Land Cruiser Jeep',
        accommodation: 'Economy',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [580, 620, 570] },
          { travelers: 4, prices: [445, 475, 425] },
          { travelers: 6, prices: [380, 425, 380] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Toyota Land Cruiser Jeep',
        accommodation: 'Comfort',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [640, 660, 600] },
          { travelers: 4, prices: [505, 515, 455] },
          { travelers: 6, prices: [445, 465, 400] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Toyota Land Cruiser Jeep',
        accommodation: 'Luxury',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [765, 815, 690] },
          { travelers: 4, prices: [620, 680, 560] },
          { travelers: 6, prices: [560, 620, 495] },
        ],
      },
    ]),
    pricingLabel: 'Tsavo East & Amboseli seasonal safari prices',
    pricingNotes: [
      'Supplied rates are in USD per person, based on a private 4×4 pop-top safari Jeep and double/twin en-suite accommodation. Enquire to confirm rates, accommodation availability, and applicable seasonal supplements.',
      'Listed periods: High Season, 3 January–31 March and 16 October–22 December; Peak Season, 1 July–15 October and 23 December–2 January; Low Season, 1 April–30 June.',
      'Single-room supplements: High Season, Economy USD 80, Comfort USD 90, Luxury USD 170; Peak Season, Economy USD 90, Comfort USD 100, Luxury USD 170. Low-season supplements were not specified.',
      'High Season accommodation supplements per person: Elerai Camp USD 90, Tawi Lodge USD 155, and Tortilis Camp USD 280.',
      'Peak Season accommodation supplements per person: Kibo Safari Camp USD 0, Tortilis Camp USD 360, Elerai Camp USD 95, and Tawi Lodge USD 215.',
      'Low Season accommodation supplements per person: Elerai Camp USD 80, Tawi Lodge USD 120, and Tortilis Camp USD 230.',
      'Festive-season supplement: USD 35 per person per night on 24, 25, 26, and 31 December and 1 January. Easter supplement: USD 35 per person per night.',
      'For 3 travellers, the per-person rate is 6% lower than the 2-person rate. For 5 travellers, it is 3% lower than the 4-person rate. For a solo traveller, add 50% to the applicable 2-person rate.',
      'Children under 3 years are free. The supplied source gives conflicting rates for ages 3–12 and above 12 to under 18, listing a 75% adult-rate charge, a USD 45 discount, and a free option. Confirm the applicable child rate before booking.',
      'Optional Maasai village visit: USD 20 per person, payable to the Maasai village chief.',
    ],
    inclusions: [
      'Nairobi airport, hotel, or residence pickup and drop-off.',
      'Private safari transport in a customized pop-top 4WD Toyota Land Cruiser Jeep.',
      'Services of an experienced English-speaking or other-language driver-guide.',
      'Accommodation in a selected Economy, Comfort, or Luxury safari lodge or tented camp.',
      'Game-viewing drives in Tsavo East and Amboseli National Parks.',
      'Park entrance fees.',
      'All meals during the safari, as specified in the itinerary.',
      'Bottled drinking water in the safari vehicle.',
      'Flying Doctors emergency medical evacuation and rescue cover.',
      'Government taxes and local levies.',
    ],
    exclusions: [
      'Bottled drinks and soft drinks.',
      'Personal expenses and services.',
      'Tips and gratuities.',
      'Optional Maasai village visit.',
      'Additional accommodation supplements or seasonal charges not included in the confirmed quotation.',
    ],
  }),
  sourceSafari({
    slug: '3-day-samburu-shaba-buffalo-springs-safari',
    title: '3-Day Samburu, Shaba & Buffalo Springs Safari',
    days: '3 days',
    place: 'Samburu, Shaba & Buffalo Springs',
    image: `${media}/2026/05/Jambo-Kenya-Safari-Ultimate-Wildlife-Safari-Adventure-650x450.webp`,
    imageAlt: 'A safari vehicle out exploring Kenya',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A three-day Nairobi road safari through Samburu Game Reserve, Shaba and Buffalo Springs, with game drives across the northern reserves.',
  }),
  sourceSafari({
    slug: '3-day-multi-lakes-safari',
    title: '3-Day Multi-Lakes Safari',
    days: '3 days',
    place: 'Lake Nakuru, Lake Baringo, Lake Bogoria & Lake Naivasha',
    image: `${media}/2026/05/Big-Five-Safaris-3-650x450.webp`,
    imageAlt: 'Wildlife on safari in Kenya',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    price: 'From $600 per person',
    route: 'Nairobi to Nairobi',
    vehicle: 'Customized pop-top 4×4 Toyota Land Cruiser Jeep',
    summary:
      'A three-day Nairobi-return road safari exploring Lake Nakuru, Lake Baringo, Lake Bogoria and Lake Naivasha, with lake activities and wildlife viewing across the Great Rift Valley.',
    detailSections: [
      {
        heading: 'Safari overview',
        paragraphs: [
          'Embark on an immersive three-day multi-lake safari starting and ending in Nairobi. Pick-up is available from your hotel, airport, or residence. Travel in a customized 4×4 Safari Jeep equipped with a portable fridge, binoculars, Wi-Fi, and more, accompanied by an experienced multilingual safari guide.',
          'Explore the Great Rift Valley lakes of Nakuru, Baringo, Bogoria, and Naivasha. The supplied itinerary describes 4×4 drives, boat rides, hiking, and cycling safaris. It also describes flexible booking; confirm availability for your dates.',
        ],
      },
      {
        heading: 'Lake Nakuru National Park',
        paragraphs: [
          'Discover Lake Nakuru National Park, where rocky escarpments meet acacia forests, waterfalls, and euphorbia trees around the lake. Flamingo numbers have declined due to natural factors, but the park remains an important wildlife destination. Look for black rhinos, Rothschild’s giraffes, lions, and varied birdlife.',
        ],
      },
      {
        heading: 'Lake Bogoria',
        paragraphs: [
          'Lake Bogoria is known for its Hot Springs and Geysers and flamingos along the alkaline lake shore. The surrounding area is also home to wildlife including cheetahs, baboons, and warthogs.',
        ],
      },
      {
        heading: 'Lake Baringo',
        paragraphs: [
          'Nearby Lake Baringo offers a contrasting landscape of rocky terrain and abundant birdlife. A boat safari is described as an opportunity to encounter crocodiles and hippos and take in the surrounding scenery.',
        ],
      },
      {
        heading: 'Lake Naivasha',
        paragraphs: [
          'Lake Naivasha is a high-altitude freshwater lake with varied flora, fauna, and aquatic life. The source describes a boat trip past hippos and wildlife along the shore, including buffalo, impala, and waterbuck, as well as a guided walking safari on Crescent Island.',
        ],
      },
      {
        heading: 'Crescent Island',
        paragraphs: [
          'The guided walking safari at Crescent Island Game Sanctuary takes visitors among gentle grazing wildlife.',
        ],
      },
      {
        heading: 'Manguo Swamp',
        paragraphs: [
          'Manguo Swamp is listed as a final stop in the supplied highlights. The source does not specify which day it falls on or provide further details about the stop.',
        ],
      },
      {
        heading: 'Route planning note',
        paragraphs: [
          'The supplied content describes a three-day journey but does not give a day-by-day destination sequence. Confirm the daily route, overnight stops, and activity order with Frenzy Adventures before booking.',
        ],
      },
      {
        heading: 'Make the safari your own',
        paragraphs: [
          'Share any preferences or customization requests with Frenzy Adventures so the team can discuss an itinerary suited to your plans.',
        ],
      },
    ],
    highlights: [
      'Lake Nakuru National Park: rhino sanctuary, varied birdlife, and scenic escarpments.',
      'Lake Bogoria: hot springs, geysers, and flamingos.',
      'Lake Baringo: birdlife and boat trips to look for crocodiles and hippos.',
      'Lake Naivasha: a boat trip and wildlife around the lake.',
      'Crescent Island: a guided walking safari among grazing wildlife.',
      'Manguo Swamp: listed as a final stop in the supplied source.',
    ],
    activities: [
      '4×4 Game Drives',
      'Boat Safari on Lake Naivasha and Lake Baringo',
      'Guided Walking Safari at Crescent Island',
      'Bird Watching around the lakes',
      'Hiking is mentioned in the source; confirm its location and arrangements.',
      'Cycling Safari is mentioned in the source; confirm its availability and whether it is included.',
    ],
    accommodationOptions: [
      {
        level: 'Luxury',
        properties: [
          { area: 'Lake Nakuru National Park', name: 'Sarova Lion Hill Game Lodge' },
          { area: 'Lake Nakuru National Park', name: 'Flamingo Hill Tented Camp' },
          { area: 'Lake Bogoria/Baringo', name: 'Island Camp Baringo' },
        ],
      },
      {
        level: 'Comfort',
        properties: [
          { area: 'Lake Nakuru National Park', name: 'Lake Nakuru Sopa Lodge' },
          { area: 'Lake Bogoria/Baringo', name: 'Bogoria Spa' },
          { area: 'Lake Bogoria/Baringo', name: 'Soi Safari Lodge' },
        ],
      },
      {
        level: 'Economy',
        properties: [
          { area: 'Lake Nakuru National Park', name: 'Lake Nakuru Lodge' },
          { area: 'Lake Bogoria/Baringo', name: 'Roberts Camp' },
        ],
      },
    ],
    itinerary: [],
    pricingTiers: [],
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Economy',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [865, 885, 775] },
          { travelers: 4, prices: [720, 730, 630] },
          { travelers: 6, prices: [660, 680, 600] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Comfort',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [895, 945, 815] },
          { travelers: 4, prices: [765, 790, 680] },
          { travelers: 6, prices: [690, 740, 620] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Luxury',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [920, 990, 885] },
          { travelers: 4, prices: [775, 815, 720] },
          { travelers: 6, prices: [710, 775, 680] },
        ],
      },
    ]),
    pricingNotes: [
      'Rates are in USD per person sharing a double/twin en-suite room.',
      'Season dates: High Season — Jan 3–Mar 31 and Oct 16–Dec 22; Peak Season — Jul 1–Oct 15 and Dec 23–Jan 2; Low Season — Apr 1–Jun 30.',
      'Single room/tent extra: High Season — Economy $110, Comfort $120, Luxury $220; Peak Season — Economy $120, Comfort $140, Luxury $220. No Low Season extra was supplied.',
      'Children under 3 years: free. Ages 3–12: 75% of adult rate with a $65 discount. Ages over 12 and under 18: free with a $65 discount. The source lists these rules under High and Low Season; confirm their application to your booking.',
      'Solo traveller: add 50% to the per-person price based on two persons.',
      'Easter, Christmas, and New Year extra per person per night: Economy $30, Comfort $40, Luxury $50.',
      'Sarova Lion Hill Game Lodge extra: $50 per person.',
      'Low Season Easter supplement: $35 per person per night at selected hotels; inquire.',
      'For selected lodges/camps, Low Season rates apply from Mar 15–31.',
    ],
    inclusions: [
      'Pick-up and drop-off at Nairobi airport, hotel, or residence, including airport–hotel transfers.',
      'Tour in a customized pop-top 4WD Toyota Land Cruiser Jeep.',
      'Services of an experienced English- or other language-speaking tour guide/driver.',
      'Accommodation in an economy, comfort, or luxury lodge or tented camp.',
      'Boat safaris at Lake Naivasha and Lake Baringo.',
      'Guided walking safari at Crescent Island.',
      'Game-viewing drives.',
      'Park entrance fees.',
      'All meals on safari.',
      'Bottled drinking water in the safari vehicle.',
      'Flying Doctors emergency medical evacuation and rescue insurance cover.',
      'Government taxes and local levies.',
      'Pickup and drop-off at Malindi or Watamu hotels and beach resorts.',
    ],
    exclusions: [
      'Bottled and soft drinks.',
      'Items and services of a personal nature.',
      'Tips and gratuities.',
    ],
  }),
  sourceSafari({
    slug: '3-day-northern-safari-aberdare-ol-pejeta',
    title: '3-Day Northern Safari: Aberdare & Ol Pejeta',
    days: '3 days',
    place: 'Aberdare National Park & Ol Pejeta Conservancy',
    image: `${media}/2024/02/Aberdare_Park_entrance-650x450.jpg`,
    imageAlt: 'Entrance to Aberdare National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A three-day Nairobi safari combining Aberdare National Park with Ol Pejeta Conservancy, including wildlife viewing in both areas and a final morning drive.',
  }),
  sourceSafari({
    slug: '3-day-samburu-fly-in-safari',
    title: 'Samburu Game Reserve 3-Day Fly-in Adventure',
    days: '3 days',
    place: 'Samburu National Reserve',
    image: `${media}/2025/11/Air-Safari-650x450.webp`,
    imageAlt: 'A small aircraft ready for an air safari',
    category: 'Air safari',
    startingPoint: 'Nairobi',
    summary:
      'A three-day fly-in journey from Nairobi to Samburu, with transfers between the airstrip and camp and private-vehicle game drives in the reserve.',
  }),
  sourceSafari({
    slug: '3-day-amboseli-air-safari',
    title: '3-Day Air Safari to Amboseli National Park',
    days: '3 days',
    place: 'Amboseli National Park',
    image: `${media}/2025/11/amboseli-national-2-650x450.webp`,
    imageAlt: 'Wildlife in Amboseli National Park',
    category: 'Air safari',
    startingPoint: 'Nairobi',
    summary:
      'A three-day Nairobi fly-in safari to Amboseli, with game drives beneath Mount Kilimanjaro and a final morning wildlife drive before flying back.',
  }),
  sourceSafari({
    slug: '3-day-surf-to-savannah-masai-mara',
    title: 'Surf to Savannah: 3-Day Masai Mara Flight Safari',
    days: '3 days',
    place: 'Malindi, Watamu & Masai Mara',
    image: `${media}/2025/11/mara-morning-baloon-and-elephants-650x450.webp`,
    imageAlt: 'A hot-air balloon above the Maasai Mara at sunrise',
    category: 'Air safari',
    startingPoint: 'Malindi & Watamu',
    summary:
      'A three-day fly-in safari connecting the Malindi and Watamu coast with the Masai Mara, including game drives on arrival, a full day in the reserve, and a return flight.',
  }),
  sourceSafari({
    slug: '3-day-diani-tsavo-east-amboseli',
    title: '3-Day Safari: Beach to Beach & Two Great Parks',
    days: '3 days',
    place: 'Diani, Tsavo East & Amboseli',
    image: `${media}/2025/11/elephant-heard-grazing-edition-650x450.webp`,
    imageAlt: 'An elephant herd grazing in Tsavo East',
    category: 'Road safari',
    startingPoint: 'Diani & South Coast',
    summary:
      'A three-day road safari from Diani to Tsavo East and Amboseli, combining game drives in both parks with a return to the coast.',
  }),
  sourceSafari({
    slug: '3-day-diani-tsavo-west-amboseli',
    title: '3-Day Tsavo West & Amboseli Safari',
    days: '3 days',
    place: 'Diani, Tsavo West & Amboseli',
    image: `${media}/2025/11/amboseli-national-park-650x450.webp`,
    imageAlt: 'The open plains of Amboseli National Park',
    category: 'Road safari',
    startingPoint: 'Diani & South Coast',
    summary:
      'A three-day drive from Diani through Tsavo West and Amboseli, with game drives in both parks before returning to the coast.',
  }),
  sourceSafari({
    slug: '3-day-beach-to-masai-mara-fly-drive',
    title: 'From Beach to Masai Mara: 3-Day Fly/Drive Safari',
    days: '3 days',
    place: 'Diani, Nairobi & Masai Mara',
    image: `${media}/2025/11/maasai-mara-2-650x450.webp`,
    imageAlt: 'The Maasai Mara seen from above',
    category: 'Air safari',
    startingPoint: 'Diani & South Coast',
    summary:
      'A three-day fly-and-drive connection from Diani to the Masai Mara via Nairobi, with game drives in the reserve and a return flight to the coast.',
  }),
  sourceSafari({
    slug: '1-day-legendary-tsavo-east-excursion',
    title: '1-Day Legendary Tsavo East Excursion',
    days: '1 day',
    place: 'Malindi, Watamu & Tsavo East',
    image: `${media}/2025/11/elephant-heard-grazing-edition-650x450.webp`,
    imageAlt: 'An elephant herd grazing in Tsavo East',
    category: 'Road safari',
    startingPoint: 'Malindi & Watamu',
    route: 'Malindi/Watamu → Tsavo East National Park → Malindi/Watamu',
    vehicle: 'Customized pop-top 4×4 Toyota Land Cruiser Jeep',
    summary:
      'A private full-day road safari from Malindi or Watamu to Tsavo East National Park, with game drives, a buffet lunch in the park, and an evening return to the coast.',
    detailSections: [
      {
        heading: 'Experience the wild beauty of Tsavo East',
        paragraphs: [
          'Trade the beach for the African savannah on a full-day excursion from Malindi or Watamu. A few hours from the coast, Tsavo East National Park offers open landscapes, remarkable wildlife, and natural landmarks.',
          'The supplied itinerary describes daily private departures, approximately 360 km round trip, pickup from selected hotels or beach resorts at about 05:00, and an expected return around 18:00. Times depend on the route, road conditions, and the day’s activities.',
        ],
      },
      {
        heading: 'Discover Tsavo East National Park',
        paragraphs: [
          'Tsavo East is known for its broad plains, red-earth landscapes, and impressive elephant herds. Its dust-red elephants take on their distinctive colour from bathing and rolling in the park’s red soil.',
          'Wildlife you may encounter includes lions, cheetahs, buffaloes, giraffes, zebras, antelopes, warthogs, and varied birdlife. Sightings depend on animal movements, weather, and conditions; they cannot be guaranteed.',
        ],
      },
      {
        heading: 'Wildlife you may encounter',
        paragraphs: [
          'Depending on the season, location, and animal movements, you may encounter lions, elephants, leopards, cheetahs, buffaloes, giraffes, zebras, hippos, crocodiles, antelopes, gerenuks, dik-diks, warthogs, hyraxes, and a variety of bird species. Sightings are not guaranteed, but your guide will make every effort to help you find and observe wildlife.',
        ],
      },
      {
        heading: 'Aruba Dam and Mudanda Rock',
        paragraphs: [
          'Aruba Dam is a man-made reservoir along the seasonal Voi River that attracts elephants, buffaloes, and other wildlife, particularly during dry periods.',
          'Mudanda Rock is a whale-backed rock formation overlooking a natural water catchment and a gathering point for elephants and other animals. Visits to these attractions depend on the day’s route and park conditions. Keep watch for hippos, crocodiles, and waterbucks around the park’s water sources.',
        ],
      },
      {
        heading: 'Your private safari experience',
        paragraphs: [
          'Travel in a customized pop-top 4×4 Toyota Land Cruiser Jeep, equipped with a portable fridge or cooler box, binoculars, long-range radio, 4G/LTE Wi-Fi, power outlets, a first-aid kit, and safari guidebooks. Baby seats are available upon request.',
          'An experienced multilingual driver-guide accompanies you, helping identify wildlife and share information about the park. Tell the team about special requests or children travelling with you so available arrangements can be discussed.',
        ],
      },
    ],
    highlights: [
      'Full-day private safari in Tsavo East National Park.',
      'Pickup and drop-off in Malindi or Watamu.',
      'Game drives in a customized pop-top 4×4 Land Cruiser Jeep.',
      'Look for Tsavo’s famous dust-red elephants.',
      'Explore Aruba Dam and Mudanda Rock when the route and park conditions allow.',
      'Search for lions, leopards, cheetahs, buffaloes, giraffes, and other wildlife.',
      'Buffet lunch at a safari lodge or tented camp in the park.',
      'Travel with an experienced multilingual safari guide.',
    ],
    activities: [
      'Morning and afternoon game drives in Tsavo East National Park.',
      'Wildlife viewing around Aruba Dam and Mudanda Rock when conditions allow.',
      'Birdlife and wildlife observation during the game drives.',
    ],
    itinerary: [
      {
        day: 1,
        title: 'A full-day wildlife adventure in Tsavo East',
        description:
          '05:00 — Hotel or beach-resort pickup in Malindi or Watamu, then depart for Tsavo East as the sun rises. Morning — Enter the park and begin a game drive across its open plains and red-earth landscapes, looking for elephants, lions, buffaloes, giraffes, zebras, antelopes, and other wildlife. Midday — Continue exploring; visit Aruba Dam and Mudanda Rock if the day’s route and park conditions allow, then enjoy a buffet lunch at a safari lodge or tented camp in the park. Afternoon — Take another game drive and look for elephants, lions, leopards, cheetahs, elands, gerenuks, impalas, and other antelope species. Approximately 16:00–18:00 — Begin the return drive to the coast; arrival at your hotel is expected around 18:00, depending on road and safari conditions.',
      },
    ],
    pricingTiers: [
      { travelers: 1, pricePerPerson: 290, currency: 'USD' },
      { travelers: 2, pricePerPerson: 200, currency: 'USD' },
      { travelers: 3, pricePerPerson: 170, currency: 'USD' },
      { travelers: 4, pricePerPerson: 150, currency: 'USD' },
      { travelers: 5, pricePerPerson: 150, currency: 'USD' },
      { travelers: 6, pricePerPerson: 140, currency: 'USD' },
    ],
    pricingOptions: [],
    pricingLabel: '2024 rates (historical)',
    pricingNotes: [
      'These are historical 2024 source rates and are not confirmed as current prices. They are per person for a private tour in the exclusive 4×4 pop-top Tour Jeep; contact Frenzy Adventures for a current quote.',
      'Children under 3 years: free. Ages 3–12 years: 75% discount off the adult rate. Ages over 12 and under 18 years: USD 20 discount.',
      'The source refers to a proposed 5% increase and says government changes to 2024 park-entry fees would be communicated by a tour consultant. Confirm current park fees, applicable supplements, child rates, and the final amount before booking.',
    ],
    inclusions: [
      'Transportation in a customized pop-top 4×4 safari Land Cruiser Jeep.',
      'Services of an experienced English-speaking or multilingual driver-guide.',
      'Game-viewing drives in Tsavo East National Park.',
      'Tsavo East National Park entrance fees.',
      'Buffet lunch.',
      'Bottled drinking water during the safari.',
      'Flying Doctors emergency medical evacuation and rescue cover.',
      'Pickup and drop-off at your Malindi or Watamu beach resort or hotel.',
      'Applicable government taxes and local levies.',
    ],
    exclusions: [
      'Bottled drinks and soft drinks.',
      'Personal expenses and additional services.',
      'Tips and gratuities.',
    ],
  }),
  sourceSafari({
    slug: '2-day-tsavo-east-taita-hills-salt-lick',
    title: '2-Day Tsavo East & Taita Hills/Salt Lick Safari',
    days: '2 days',
    place: 'Tsavo East & Taita Hills Wildlife Sanctuary',
    image: `${media}/2025/11/Sarova-Salt-Lick-Game-Lodge-Waterhole-scaled-1-650x450.webp`,
    imageAlt: 'A waterhole at Salt Lick Game Lodge',
    category: 'Road safari',
    startingPoint: 'Malindi & Watamu',
    price: 'From $315 per person',
    route: 'Watamu/Malindi → Tsavo East → Taita Hills → Watamu/Malindi',
    vehicle: 'Customized 4×4 pop-top Toyota Land Cruiser Jeep',
    summary:
      'A private two-day safari from Watamu or Malindi, combining wildlife drives in Tsavo East and Taita Hills Wildlife Sanctuary with an overnight lodge stay.',
    detailSections: [
      {
        heading: 'Two wildlife destinations in one safari',
        paragraphs: [
          'Travel inland from your beach resort or hotel in Watamu or Malindi for a private safari combining Tsavo East National Park’s open savannah and red-earth landscapes with the dramatic hills, lush vegetation, and wildlife of Taita Hills Wildlife Sanctuary.',
          'The safari starts and ends at your Watamu or Malindi hotel or beach resort, with one overnight stay in Taita Hills. Travel in a customized 4×4 pop-top Toyota Land Cruiser Jeep with a portable fridge/cooler box, binoculars, long-range radio, 4G/LTE Wi-Fi, AC 230V power outlets, a first-aid kit, and safari guidebooks. Baby seats are available upon request.',
        ],
      },
      {
        heading: 'Tsavo East National Park',
        paragraphs: [
          'Tsavo East, one of Kenya’s largest and most celebrated national parks, is known for expansive open plains, red-earth scenery, and dust-red elephants, whose colour comes from bathing and rolling in the park’s red soil. Game drives may offer opportunities to look for elephants, lions, leopards, cheetahs, buffaloes, giraffes, zebras, antelopes, warthogs, ostriches, baboons, and birdlife.',
          'The supplied itinerary names Aruba Dam, a wildlife-viewing area along the seasonal Voi River, and Mudanda Rock, a whale-backed rock formation overlooking a natural water catchment. Visits depend on the day’s route and wildlife movements. Tsavo East also offers rich birdlife, including lovebirds and sacred ibises.',
          'Wildlife sightings are not guaranteed: animals move freely in their natural habitats. Your experienced guide will make every effort to help locate and observe them.',
        ],
      },
      {
        heading: 'Taita Hills Wildlife Sanctuary',
        paragraphs: [
          'Smaller than Tsavo East, Taita Hills Wildlife Sanctuary offers a contrasting setting of lush vegetation, rolling hills, and dramatic landscapes. Wildlife may include elephants, lions, buffaloes, giraffes, and other large mammals. The sanctuary also provides panoramic views of the neighboring Taita Hills and opportunities for wildlife photography.',
        ],
      },
      {
        heading: 'Overnight accommodation',
        paragraphs: [
          'The supplied options are Salt Lick Safari Lodge, known for its elevated design and wildlife-viewing setting, and Taita Hills Safari Resort & Spa, described as a comfortable resort in the sanctuary surroundings. Accommodation is in double or twin en-suite rooms, subject to availability and selection. Meals are included during the safari.',
          'For general information, see the Accommodation Guides; confirm the selected property and room availability for your dates.',
        ],
      },
      {
        heading: 'Schedule confirmation',
        paragraphs: [
          'The source gives a broad two-day route but does not specify exact game-drive times, meal schedules, or the full activity sequence. Morning drives on Day 2 depend on the selected programme. Confirm the final itinerary and timings with Frenzy Adventures before travel.',
        ],
      },
    ],
    highlights: [
      'Private two-day safari from Watamu or Malindi.',
      'Wildlife game drives across Tsavo East’s open savannah.',
      'Look for Tsavo’s distinctive dust-red elephants.',
      'Visit Aruba Dam and Mudanda Rock when the route and conditions allow.',
      'Explore the scenic hills and wildlife habitats of Taita Hills Wildlife Sanctuary.',
      'Panoramic views and wildlife photography opportunities in Taita Hills.',
      'Discover Tsavo East birdlife, including lovebirds and sacred ibises.',
      'One overnight stay at Salt Lick Safari Lodge or Taita Hills Safari Resort & Spa, subject to availability.',
    ],
    activities: [
      'Wildlife game drives in Tsavo East National Park.',
      'Wildlife viewing in Taita Hills Wildlife Sanctuary, as arranged in the final itinerary.',
      'Birdlife observation during the safari drives.',
      'Wildlife photography and scenic viewing in Taita Hills.',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Watamu/Malindi to Tsavo East and Taita Hills',
        description:
          'Begin with an early pickup from your Watamu or Malindi hotel or beach resort at the time arranged with the team. Travel inland in a customized 4×4 pop-top Land Cruiser. In Tsavo East, take a game drive across the open plains and red-earth landscapes, looking for elephants, lions, leopards, cheetahs, buffaloes, giraffes, zebras, antelopes, warthogs, ostriches, baboons, and birdlife. Depending on the route and wildlife movements, visit Aruba Dam and Mudanda Rock. Enjoy lunch before continuing wildlife viewing in the park, then travel to Taita Hills Wildlife Sanctuary for another wildlife experience. Check in at Salt Lick Safari Lodge or Taita Hills Safari Resort & Spa for dinner and an overnight stay.',
        accommodation: 'Salt Lick Safari Lodge or Taita Hills Safari Resort & Spa, subject to availability',
      },
      {
        day: 2,
        title: 'Taita Hills Wildlife Sanctuary to Watamu/Malindi',
        description:
          'Enjoy breakfast at the lodge. Depending on the selected programme, take a morning game drive in the sanctuary, looking for elephants, lions, buffaloes, giraffes, and other wildlife. Continue discovering the sanctuary’s landscapes and wildlife habitats, with panoramic views of the Taita Hills and opportunities for wildlife photography. Have meals as arranged, then begin the return journey to your Watamu or Malindi hotel or beach resort. The exact activity sequence and departure time are to be confirmed.',
      },
    ],
    pricingTiers: [],
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Double/twin en-suite room',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [480, 500, 460] },
          { travelers: 4, prices: [375, 385, 355] },
          { travelers: 6, prices: [335, 355, 315] },
        ],
      },
    ]),
    pricingLabel: 'Seasonal safari rates',
    pricingNotes: [
      'Rates are in USD per person and include private 4×4 pop-top safari transportation and accommodation in double or twin en-suite rooms.',
      'Travel periods: High Season, 2 January–31 March and 1 November–21 December; Peak Season, 1 July–31 October and 22 December–1 January; Low Season, 1 April–30 June.',
      'The guide gives base rates for groups of 2, 4, and 6. For 3 people, the rate is 6% less per person than the two-person rate; for 5 people, it is 3% less per person than the four-person rate. For a solo traveller, add 50% to the two-person per-person rate.',
      'Single-room supplement: High Season USD 40; Peak Season USD 90; Low Season: not applicable in the supplied rate guide.',
      'Christmas/New Year supplement: USD 35 per person per night on 24, 25, 26 and 31 December and 1 January. Easter supplement: USD 35 per person per night.',
      'Children under 3 years: free. Children aged 3–12 years: 75% discount on the adult rate. Children above 12 and below 18 years: USD 20 discount.',
    ],
    inclusions: [
      'Transportation in a customized pop-top 4×4 safari Land Cruiser Jeep.',
      'Services of an experienced English-speaking or multilingual driver-guide.',
      'Accommodation at Taita Hills Safari Resort & Spa or Salt Lick Safari Lodge, subject to selection and availability.',
      'Wildlife game drives in Tsavo East and Taita Hills as arranged in the final itinerary.',
      'Applicable park and sanctuary entrance fees.',
      'All meals during the safari.',
      'Bottled drinking water in the safari vehicle.',
      'Flying Doctors emergency medical evacuation and rescue cover.',
      'Pickup and drop-off at a Watamu or Malindi hotel or beach resort, or another agreed coastal location.',
      'Applicable government taxes and local levies.',
    ],
    exclusions: [
      'Bottled drinks and soft drinks.',
      'Personal expenses and services.',
      'Tips and gratuities.',
    ],
  }),
  sourceSafari({
    slug: '2-day-tsavo-east-from-malindi-watamu',
    title: '2-Day Tsavo East Safari: Beach to Beach',
    days: '2 days',
    place: 'Malindi, Watamu & Tsavo East',
    image: `${media}/2026/05/ngutuni-sanctuary-kenya-main-650x450.jpg`,
    imageAlt: 'Elephants in Tsavo East National Park',
    category: 'Road safari',
    startingPoint: 'Malindi & Watamu',
    price: 'From $220 per person',
    route: 'Malindi/Watamu → Tsavo East National Park → Malindi/Watamu',
    vehicle: 'Customized 4×4 pop-top Safari Jeep',
    summary:
      'A private two-day Tsavo East safari from Malindi or Watamu, with game drives, an overnight lodge or tented-camp stay, and a return to the coast.',
    detailSections: [
      {
        heading: 'A two-day safari from beach to beach',
        paragraphs: [
          'Start and finish at your Malindi or Watamu beach resort or hotel. The supplied pickup time is 08:00 from both locations. Travel in a custom-designed 4×4 pop-top Safari Jeep with a portable fridge/cooler box, four pairs of binoculars, long-range radio, sandbags, 4G/LTE Wi-Fi, AC 230V power outlets, a first-aid kit, safari guidebooks, and baby seats available upon request. A professional multilingual driver-guide accompanies you.',
          'Tsavo East is a few hours from the coast. The package includes game drives, park entrance fees, accommodation, and meals, with Economy, Comfort, and Luxury lodge or tented-camp options.',
        ],
      },
      {
        heading: 'Explore Tsavo East National Park',
        paragraphs: [
          'One of Kenya’s oldest and largest parks, Tsavo East is known for rugged red-dust terrain, ancient lava flows, expansive savannah, and herds of dust-red elephants. Watering places draw wildlife including lions, leopards, buffaloes, giraffes, zebras, warthogs, crocodiles, hippos, waterbucks, lesser kudu, gerenuk, and many bird species.',
          'The itinerary features Aruba Dam, a man-made watering point on the north bank of the seasonal Voi River, and Mudanda Rock, where animals gather at the natural water catchment. Game drives span the two-day visit, including afternoon and morning viewing.',
        ],
      },
      {
        heading: 'Accommodation options',
        paragraphs: [
          'Stay overnight in Tsavo East at an available safari lodge or tented camp in your selected category. Accommodation is in a double or twin en-suite room, and meals are included. For general information, see the Accommodation Guides and confirm the property available for your dates.',
        ],
      },
      {
        heading: 'Wildlife sightings',
        paragraphs: [
          'Possible sightings in Tsavo East include dust-red elephants, buffaloes, lions, cheetahs, hippos, crocodiles, waterbucks, lesser kudu, gerenuk, giraffes, ostriches, zebras, hyraxes, antelopes, impalas, and other wildlife. Sightings depend on animal movements and conditions.',
        ],
      },
    ],
    highlights: [
      'Private two-day Tsavo East safari departing from and returning to Malindi or Watamu.',
      'Witness herds of dust-red elephants wallowing, rolling, or foraging.',
      'Look for lions, giraffes, buffaloes, zebras, crocodiles, hippos, and other wildlife.',
      'Visit Aruba Dam, a popular wildlife-viewing spot by the seasonal Voi River.',
      'Enjoy game drives on the afternoon of Day 1 and morning of Day 2.',
      'Choose Economy, Comfort, or Luxury lodge or tented-camp accommodation.',
    ],
    activities: [
      'Afternoon and morning game drives in Tsavo East National Park.',
      'Wildlife viewing around Aruba Dam and Mudanda Rock.',
      'Birdlife observation and wildlife photography during game drives.',
    ],
    accommodationOptions: [
      {
        level: 'Luxury',
        properties: [
          { area: 'Tsavo East', name: 'Satao Camp' },
          { area: 'Tsavo East', name: 'Ashnil Aruba Tents' },
        ],
      },
      {
        level: 'Comfort',
        properties: [
          { area: 'Tsavo East', name: 'Voi Wildlife Lodge' },
          { area: 'Tsavo East', name: 'Ashnil Aruba Lodge' },
          { area: 'Tsavo East', name: 'Sentrim Tsavo Camp' },
          { area: 'Tsavo East', name: 'Galana Crocodile Camp' },
          { area: 'Tsavo East', name: 'Ngutuni Safari Lodge' },
        ],
      },
      {
        level: 'Economy',
        properties: [{ area: 'Tsavo East', name: 'Voi Safari Lodge' }],
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Malindi/Watamu to Tsavo East',
        description:
          'Depart from your Malindi or Watamu resort at 08:00 and travel inland to Tsavo East. Arrive mid-morning for a game drive across the plains, looking for large elephant herds and other wildlife. Enjoy lunch and guidance from your driver-guide on wildlife viewing. In the afternoon, continue with another game drive as animals become active around grazing and water sources. Check in at your selected Tsavo East lodge or tented camp for dinner and overnight. Meals: lunch and dinner.',
        accommodation: 'Selected Economy, Comfort, or Luxury lodge/tented camp in Tsavo East',
      },
      {
        day: 2,
        title: 'Morning game drive and return to Malindi/Watamu',
        description:
          'Set out for early-morning wildlife viewing as the day begins, then return to your accommodation for breakfast and check out. Continue game viewing around Mudanda Rock and Aruba Dam, where antelopes, impalas, waterbucks, elephants, and other wildlife may gather. Have lunch at an open-air restaurant overlooking the Tsavo East plains, then return to the coast. The source estimates about 170 km and approximately 3 hours for the return, with arrival at your hotel or resort around 17:00. Meals: breakfast and lunch.',
      },
    ],
    pricingTiers: [],
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Economy',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [345, 355, 335] },
          { travelers: 4, prices: [250, 260, 250] },
          { travelers: 6, prices: [220, 230, 220] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Comfort',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [375, 375, 345] },
          { travelers: 4, prices: [280, 280, 260] },
          { travelers: 6, prices: [250, 250, 225] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Luxury',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [440, 460, 385] },
          { travelers: 4, prices: [355, 375, 300] },
          { travelers: 6, prices: [315, 345, 260] },
        ],
      },
    ]),
    pricingLabel: 'Seasonal safari rates',
    pricingNotes: [
      'Rates are in USD per person for a private 4×4 pop-top Tour Jeep and double or twin en-suite accommodation.',
      'Travel periods: High Season, 2 January–31 March and 1 November–21 December; Peak Season, 1 July–31 October and 22 December–1 January; Low Season, 1 April–30 June.',
      'For 3 people, the rate is 6% less per person than the applicable two-person rate. For 5 people, it is 3% less per person than the applicable four-person rate. For a solo traveller, add 50% to the applicable two-person rate.',
      'Single-room supplements by category: High Season, Economy USD 30, Comfort USD 45, Luxury USD 85; Peak Season, USD 30, USD 45, USD 90 respectively; Low Season: not applicable.',
      'Christmas/New Year supplement: USD 35 per person per night on 24, 25, 26 and 31 December and 1 January. Easter supplement: USD 35 per person per night.',
      'The child-rate source is inconsistent: children under 3 years are free; for ages 3–12 it states 75% of the adult rate and a USD 20 discount. For ages above 12 and below 18 it lists free, 75% of the adult rate, and a USD 20 discount without specifying which applies. Confirm child rates before quoting.',
    ],
    inclusions: [
      'Transportation in a customized pop-up-top 4×4 safari Jeep.',
      'Services of an English-, German-, or Italian-speaking driver-guide.',
      'Accommodation in an Economy, Comfort, or Luxury lodge or tented camp.',
      'Tsavo East National Park entrance fees and game drives.',
      'All meals during the safari.',
      'Bottled drinking water in the safari vehicle.',
      'Flying Doctors emergency medical evacuation and rescue cover.',
      'Pickup and drop-off at Malindi or Watamu beach resorts or hotels.',
    ],
    exclusions: [
      'Bottled and soft drinks.',
      'Personal items and services.',
      'Tips and gratuities.',
    ],
  }),
  sourceSafari({
    slug: '2-day-diani-tsavo-east-west',
    title: '2-Day Tsavo East & Tsavo West Safari from Malindi/Watamu',
    days: '2 days',
    place: 'Malindi, Watamu, Tsavo East & Tsavo West',
    image: `${media}/2026/06/Tsavo-Elephant2-650x450.webp`,
    imageAlt: 'An elephant on safari in Kenya',
    category: 'Road safari',
    startingPoint: 'Malindi & Watamu',
    price: 'From $310 per person',
    route: 'Malindi/Watamu → Tsavo East → Tsavo West → Malindi/Watamu',
    vehicle: 'Customized 4×4 pop-top safari Land Cruiser Jeep',
    summary:
      'A private two-day coast-to-wilderness safari from Malindi or Watamu, combining Tsavo East game drives with Tsavo West’s volcanic landscapes, Mzima Springs, and an overnight lodge or tented-camp stay.',
    detailSections: [
      {
        heading: 'A private safari from the coast',
        paragraphs: [
          'Travel from your Malindi or Watamu hotel or beach resort into Tsavo East and Tsavo West National Parks. The route combines Tsavo East’s expansive red-earth plains with Tsavo West’s rolling green hills, volcanic formations, natural springs, and wildlife habitats.',
          'Pickup is scheduled for 05:00 from Malindi or 08:00 from Watamu. The customized 4×4 pop-top safari Land Cruiser Jeep has a portable fridge/cooler box, four pairs of binoculars, a long-range radio, sandbags for stability, 4G/LTE Wi-Fi, AC 230V power outlets, a first-aid kit, safari guidebooks, and side steps. Baby seats are available upon request. An experienced, multilingual safari guide accompanies the group.',
        ],
      },
      {
        heading: 'Tsavo East National Park',
        paragraphs: [
          'Tsavo East is known for its expansive open plains, red-earth landscapes, and dust-red elephants, whose colour comes from bathing and rolling in the park’s red soil. Game drives may offer opportunities to look for lions, leopards, elephants, buffaloes, giraffes, cheetahs, antelopes, warthogs, and birdlife.',
          'The route may include the Galana River, a scenic water source with palm-fringed banks, Aruba Dam along the seasonal Voi River, and Kanderi Swamp, a wetland where wildlife gathers around available water. Visits depend on the confirmed route and conditions.',
        ],
      },
      {
        heading: 'Tsavo West National Park and Mzima Springs',
        paragraphs: [
          'Tsavo West offers a contrast of rolling green hills, volcanic formations, savannah, and natural springs. Mzima Springs is an oasis supplied by underground water from the Chyulu Hills. Its clear waters support hippos, crocodiles, fish, and waterbirds, and visitors can walk along the scenic pathways with a guide.',
          'Tsavo West is also home to Ngulia Rhino Sanctuary, which protects endangered black rhinos. Any visit to the sanctuary or associated conservation areas depends on the confirmed route and available time.',
        ],
      },
      {
        heading: 'Wildlife and sightings',
        paragraphs: [
          'Across the two parks, wildlife may include elephants, buffaloes, lions, leopards, cheetahs, giraffes, black rhinos, crocodiles, hippos, zebras, mongooses, porcupines, hyraxes, impalas, warthogs, Thomson’s gazelles, and numerous bird species. The supplied source cites more than 600 bird species across the region.',
          'Sightings are not guaranteed: animals move freely according to season, location, and natural conditions. Your guide will make every effort to help locate wildlife.',
        ],
      },
      {
        heading: 'Accommodation and room details',
        paragraphs: [
          'Choose an available Economy, Comfort, or Luxury safari lodge or tented camp according to your preferences and the confirmed package. Accommodation is in a double or twin en-suite room, subject to availability.',
          'Soroi Lions Bluff Lodge is listed as a Luxury accommodation option. Confirm the selected property, category, and availability before booking. For general information, see the Accommodation Guides.',
        ],
      },
      {
        heading: 'Meals and travel estimates',
        paragraphs: [
          'The supplied meal plan is lunch and dinner on Day 1, followed by breakfast and lunch on Day 2. The source estimates approximately 120 km to Tsavo East, a return journey of approximately 240 km, and a 5–6 hour return drive. Actual routing and journey times depend on the confirmed itinerary and road conditions.',
        ],
      },
    ],
    highlights: [
      'Private two-day safari from Malindi or Watamu.',
      'Game drives across Tsavo East’s red-earth savannah and wildlife habitats.',
      'Look for Tsavo’s distinctive dust-red elephants.',
      'Explore the Galana River, Aruba Dam, and Kanderi Swamp when the route allows.',
      'Experience Tsavo West’s volcanic landscapes, rolling hills, and natural springs.',
      'Visit Mzima Springs and take a guided walk along its pathways.',
      'Discover Ngulia Rhino Sanctuary and its black rhino conservation programme, subject to the confirmed route.',
      'Choose Economy, Comfort, or Luxury accommodation, subject to availability.',
      'Special accommodation option: Soroi Lions Bluff Lodge.',
    ],
    activities: [
      'Wildlife game drives in Tsavo East and Tsavo West.',
      'Wildlife and birdlife observation.',
      'Guided walking at Mzima Springs.',
      'Wildlife viewing and photography, subject to conditions.',
    ],
    accommodationOptions: [
      {
        level: 'Luxury',
        properties: [
          { area: 'Tsavo West', name: 'Kilaguni Serena Safari Lodge' },
          { area: 'Tsavo West', name: 'Severin Safari Camp' },
          { area: 'Tsavo West', name: 'Ziwani Tented Camp' },
          { area: 'Tsavo West', name: 'Salt Lick Safari Lodge' },
          { area: 'Tsavo West', name: 'Soroi Lions Bluff Lodge' },
        ],
      },
      {
        level: 'Comfort',
        properties: [{ area: 'Tsavo West', name: 'Kilaguni Serena Safari Lodge' }],
      },
      {
        level: 'Economy',
        properties: [{ area: 'Tsavo West', name: 'Ngulia Safari Lodge' }],
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Malindi/Watamu – Tsavo East – Tsavo West',
        description:
          'Pickup is at 05:00 in Malindi or 08:00 in Watamu. Travel inland by the Malindi–Sala Gate route; the source estimates approximately 120 km to Tsavo East. After entering the park, take a game drive across its open plains and red-earth landscapes, looking for dust-red elephants, lions, buffaloes, giraffes, antelopes, and other wildlife. The route may include Aruba Dam and Kanderi Swamp. Enjoy lunch and a short midday break, then continue game viewing in Tsavo East. Later, travel toward Tsavo West; depending on the confirmed route and available time, explore areas connected with the park’s wildlife and rhino conservation programme. Check in at the selected lodge or tented camp, enjoy dinner, and stay overnight. Meal plan: lunch and dinner.',
        accommodation: 'Selected Economy, Comfort, or Luxury lodge/tented camp, subject to availability',
      },
      {
        day: 2,
        title: 'Tsavo West – Mzima Springs – Malindi/Watamu',
        description:
          'Enjoy breakfast at your accommodation and a morning game drive through Tsavo West’s varied landscapes. Continue to Mzima Springs for a guided walk along the lush pathways, where the clear water is home to hippos, crocodiles, fish, and waterbirds. Zebras, monkeys, baboons, and occasionally elephants may be seen in the surrounding vegetation. If time permits, visit the Rhino Sanctuary. Have lunch before beginning the return journey to the coast. The source estimates approximately 240 km for the return journey and 5–6 hours of driving. Drop-off is at your Malindi or Watamu hotel or beach resort. Meal plan: breakfast and lunch.',
      },
    ],
    pricingTiers: [],
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Economy',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [490, 500, 470] },
          { travelers: 4, prices: [365, 395, 365] },
          { travelers: 6, prices: [335, 365, 310] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Comfort',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [500, 510, 480] },
          { travelers: 4, prices: [385, 405, 375] },
          { travelers: 6, prices: [355, 375, 320] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Luxury',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [535, 550, 525] },
          { travelers: 4, prices: [430, 465, 420] },
          { travelers: 6, prices: [400, 430, 370] },
        ],
      },
    ]),
    pricingLabel: 'Seasonal safari rates',
    pricingNotes: [
      'Rates are in USD per person and include private safari transportation and accommodation in double or twin en-suite rooms.',
      'Travel periods: High Season, 2 January–31 March and 1 November–21 December; Peak Season, 1 July–31 October and 22 December–1 January; Low Season, 1 April–30 June.',
      'For 3 people, the rate is 6% less per person than the applicable two-person rate. For 5 people, it is 3% less per person than the applicable four-person rate. For a solo traveller, add 50% to the applicable two-person rate.',
      'Single-room supplements: High Season, Economy USD 40, Comfort USD 45, Luxury USD 85; Peak Season, Economy USD 40, Comfort USD 45, Luxury USD 95; Low Season: not applicable.',
      'Christmas/New Year supplement: USD 35 per person per night on 24, 25, 26 and 31 December and 1 January. Easter supplement: USD 35 per person per night.',
      'For 3 people, the rate is 6% less per person than the applicable two-person rate. For 5 people, it is 3% less per person than the applicable four-person rate. For a solo traveller, add 50% to the applicable two-person rate.',
      'Children under 3 years are free. The supplied guide lists ages 3–12 as 75% of the adult rate and also mentions a USD 35 discount. For ages above 12 and below 18, it lists free, 75% of the adult rate, and a USD 35 discount without specifying which applies. Confirm child rates before quoting.',
      'The source lists Kilaguni Serena Safari Lodge under both Comfort and Luxury accommodation categories; confirm the applicable room and package category.',
    ],
    inclusions: [
      'Transportation in a customized 4×4 pop-top safari Land Cruiser Jeep.',
      'Services of an experienced English-speaking or multilingual driver-guide.',
      'Accommodation in a selected double or twin en-suite room.',
      'Game drives in Tsavo East and Tsavo West.',
      'Applicable national park entrance fees.',
      'Meals as outlined in the itinerary: lunch and dinner on Day 1, breakfast and lunch on Day 2.',
      'Bottled drinking water in the safari vehicle.',
      'Flying Doctors emergency medical evacuation and rescue insurance cover.',
      'Government taxes and local levies.',
    ],
    exclusions: [
      'Bottled drinks and soft drinks.',
      'Personal expenses and services.',
      'Tips and gratuities.',
    ],
  }),
  sourceSafari({
    slug: '2-day-diani-tsavo-east',
    title: 'Diani Beach to Tsavo East: 2-Day Safari',
    days: '2 days',
    place: 'Diani & Tsavo East',
    image: `${media}/2025/11/elephant-heard-grazing-edition-650x450.webp`,
    imageAlt: 'An elephant herd grazing in Tsavo East',
    category: 'Road safari',
    startingPoint: 'Diani & South Coast',
    price: 'From $220 per person',
    route: 'Diani/Tiwi/South Coast → Tsavo East → Diani/South Coast',
    vehicle: 'Customized pop-top 4×4 safari Land Cruiser Jeep',
    summary:
      'A private two-day Diani and South Coast safari to Tsavo East, with game drives, an overnight lodge or tented-camp stay, and a return to the coast.',
    detailSections: [
      {
        heading: 'A private safari from Diani and the South Coast',
        paragraphs: [
          'Depart from Diani Beach, Tiwi Beach, or another selected South Coast location. The supplied pickup time for Diani and Tiwi resorts is 07:00; collection from Galu, Msambweni, Shimoni, and other selected locations is subject to confirmation.',
          'Travel in a customized pop-top 4×4 safari Land Cruiser Jeep with a portable fridge/cooler box, binoculars, long-range radio, sandbags, 4G/LTE Wi-Fi, AC 230V power outlets, a first-aid kit, safari guidebooks, and baby seats available upon request. Side steps are also available upon request. An experienced multilingual driver-guide accompanies the safari.',
        ],
      },
      {
        heading: 'Explore Tsavo East National Park',
        paragraphs: [
          'Tsavo East is known for expansive savannah, red-earth landscapes, and herds of dust-red elephants. Game drives may offer opportunities to look for lions, leopards, cheetahs, buffaloes, giraffes, zebras, antelopes, hippos, crocodiles, and birdlife.',
          'Mudanda Rock rises above the surrounding landscape and overlooks a natural water catchment where elephants and other wildlife may gather. Aruba Dam, built along the Voi River, is another important water source and wildlife-viewing location. Wildlife around both attractions varies with season and water availability.',
        ],
      },
      {
        heading: 'Wildlife sightings',
        paragraphs: [
          'Animals that may be encountered include elephants, lions, leopards, cheetahs, black rhinos, buffaloes, giraffes, zebras, impalas, Grant’s gazelles, dik-diks, waterbucks, gerenuks, lesser kudus, spotted hyenas, hippos, crocodiles, ostriches, and many bird species. Sightings are not guaranteed; your guide will make every effort to help locate wildlife in its natural habitat.',
        ],
      },
      {
        heading: 'Accommodation options',
        paragraphs: [
          'Choose an available Economy, Comfort, or Luxury safari lodge or tented camp. Accommodation is in a selected double or twin en-suite room and is subject to availability. See the Accommodation Guides for general information and confirm the property for your dates.',
        ],
      },
    ],
    highlights: [
      'Private two-day safari from Diani Beach, Tiwi Beach, or a selected South Coast location.',
      'Multiple game drives across Tsavo East National Park.',
      'Look for Tsavo’s famous dust-red elephants, lions, leopards, cheetahs, giraffes, and buffaloes.',
      'Visit Mudanda Rock and its natural water catchment.',
      'Explore Aruba Dam, a wildlife gathering point along the Voi River.',
      'Experience an early-morning game drive and sunrise in the park.',
      'Choose Economy, Comfort, or Luxury lodge or tented-camp accommodation.',
    ],
    activities: [
      'Morning and afternoon game drives in Tsavo East.',
      'Wildlife viewing around Mudanda Rock and Aruba Dam.',
      'Birdlife observation and wildlife photography.',
    ],
    accommodationOptions: [
      {
        level: 'Luxury',
        properties: [
          { area: 'Tsavo East', name: 'Satao Camp' },
          { area: 'Tsavo East', name: 'Ashnil Aruba Tents' },
        ],
      },
      {
        level: 'Comfort',
        properties: [
          { area: 'Tsavo East', name: 'Ashnil Aruba Lodge' },
          { area: 'Tsavo East', name: 'Sentrim Tsavo Camp' },
          { area: 'Tsavo East', name: 'Voi Wildlife Lodge' },
          { area: 'Tsavo East', name: 'Galana Crocodile Camp' },
          { area: 'Tsavo East', name: 'Ngutuni Safari Lodge' },
        ],
      },
      {
        level: 'Economy',
        properties: [{ area: 'Tsavo East', name: 'Voi Safari Lodge' }],
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Diani Beach – Tsavo East National Park',
        description:
          'Pickup is at 07:00 from your Diani Beach or Tiwi Beach hotel or resort. Travel through Mombasa using the Likoni Ferry crossing, then join the Nairobi–Mombasa highway for the journey to Tsavo East. The supplied estimate is approximately 120 km and 2½ hours. On arrival, take a game drive across the park’s plains, looking for elephants, buffaloes, giraffes, zebras, antelopes, lions, cheetahs, and other wildlife. Enjoy lunch, then continue with an afternoon game drive; Mudanda Rock or Aruba Dam may be included depending on route and available time. Check in at your selected lodge or tented camp for dinner and overnight. Meals: lunch and dinner.',
        accommodation: 'Selected Economy, Comfort, or Luxury lodge/tented camp in Tsavo East',
      },
      {
        day: 2,
        title: 'Tsavo East National Park – Diani Beach',
        description:
          'Rise early for a sunrise game drive, then return to the lodge for breakfast and check out. Continue with a final game drive toward the park exit, with further opportunities to view wildlife and landscapes. Stop for lunch at an open-plan rustic restaurant overlooking the Tsavo East plains, then return via Mombasa and the Likoni Ferry. The source estimates approximately 170 km and 3 hours for the drive back; arrival is expected in the late afternoon. Drop-off is at Diani Beach or the confirmed South Coast location. Meals: breakfast and lunch.',
      },
    ],
    pricingTiers: [],
    pricingOptions: buildPricingOptions([
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Economy',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [345, 355, 335] },
          { travelers: 4, prices: [250, 260, 250] },
          { travelers: 6, prices: [220, 230, 220] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Comfort',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [375, 375, 345] },
          { travelers: 4, prices: [285, 280, 260] },
          { travelers: 6, prices: [250, 250, 225] },
        ],
      },
      {
        vehicle: 'Private 4×4 pop-top Tour Jeep',
        accommodation: 'Luxury',
        seasons: ['High Season', 'Peak Season', 'Low Season'],
        rates: [
          { travelers: 2, prices: [440, 460, 385] },
          { travelers: 4, prices: [355, 375, 305] },
          { travelers: 6, prices: [315, 345, 260] },
        ],
      },
    ]),
    pricingLabel: 'Seasonal safari rates',
    pricingNotes: [
      'Rates are in USD per person for a private 4×4 pop-top safari Jeep and double or twin en-suite accommodation.',
      'Travel periods: High Season, 2 January–31 March and 1 November–21 December; Peak Season, 1 July–31 October and 22 December–1 January; Low Season, 1 April–30 June.',
      'For 3 people, the rate is 6% less per person than the applicable two-person rate. For 5 people, it is 3% less per person than the applicable four-person rate. For a solo traveller, add 50% to the applicable two-person rate.',
      'Single-room supplements by category: High Season, Economy USD 30, Comfort USD 45, Luxury USD 85; Peak Season, USD 30, USD 45, USD 90 respectively; Low Season: not applicable.',
      'Christmas/New Year supplement: USD 35 per person per night on 24, 25, 26 and 31 December and 1 January. Easter supplement: USD 35 per person per night.',
      'The child-rate source is inconsistent: children under 3 years are free; for ages 3–12 it states 75% of the adult rate and a USD 20 discount. For ages above 12 and below 18 it lists free, 75% of the adult rate, and a USD 20 discount without specifying which applies. Confirm child rates before quoting.',
    ],
    inclusions: [
      'Private transportation in a customized pop-top 4×4 safari Land Cruiser Jeep.',
      'Services of an experienced English-, German-, or Italian-speaking driver-guide, subject to availability.',
      'One night of accommodation in a selected Economy, Comfort, or Luxury lodge or tented camp.',
      'Tsavo East National Park entrance fees and game drives.',
      'All meals during the safari.',
      'Bottled drinking water in the safari vehicle.',
      'Flying Doctors emergency medical evacuation and rescue cover.',
      'Pickup and drop-off at Diani Beach and selected South Coast locations, including Galu, Tiwi, Msambweni, and Shimoni.',
      'Applicable government taxes and local levies.',
    ],
    exclusions: [
      'Bottled drinks and soft drinks.',
      'Personal expenses and services.',
      'Tips and gratuities.',
    ],
  }),
  sourceSafari({
    slug: '4-day-masai-mara-road-safari',
    title: '4-Day, 3-Night Masai Mara Game Reserve Safari',
    days: '4 days',
    place: 'Masai Mara',
    image: `${media}/2025/11/maasai-mara-2-650x450.webp`,
    imageAlt: 'The Maasai Mara seen from above',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A four-day Nairobi road safari to the Masai Mara, with game drives on arrival, two full days to explore the reserve, and a final morning drive.',
  }),
  sourceSafari({
    slug: '4-day-tsavo-east-west-amboseli-from-nairobi',
    title: '4-Day Tsavo East, Tsavo West & Amboseli Safari',
    days: '4 days',
    place: 'Tsavo East, Tsavo West & Amboseli',
    image: `${media}/2025/11/amboseli-national-park-650x450.webp`,
    imageAlt: 'The open plains of Amboseli National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A Nairobi-return four-day road safari through Tsavo East, Tsavo West and Amboseli, with game drives, Mzima Springs and Kilimanjaro views.',
  }),
  sourceSafari({
    slug: '4-day-lake-nakuru-naivasha-masai-mara',
    title: '4-Day Rhinos, Lions & Hippos Safari',
    days: '4 days',
    place: 'Lake Nakuru, Lake Naivasha & Masai Mara',
    image: `${media}/2025/12/leopard-650x450.jpg`,
    imageAlt: 'A leopard in the Maasai Mara',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A four-day Nairobi loop combining Lake Nakuru wildlife viewing, Lake Naivasha boat and walking activities, and game drives in the Masai Mara.',
  }),
  sourceSafari({
    slug: '4-day-lake-naivasha-masai-mara',
    title: '4-Day Lake Naivasha & Masai Mara Safari',
    days: '4 days',
    place: 'Lake Naivasha & Masai Mara',
    image: `${media}/2025/11/mara-morning-baloon-and-elephants-650x450.webp`,
    imageAlt: 'A hot-air balloon above the Maasai Mara at sunrise',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A four-day Nairobi safari with wildlife drives, a Lake Naivasha boat safari and guided walking activities, followed by game viewing in the Masai Mara.',
  }),
  sourceSafari({
    slug: '4-day-ol-pejeta-samburu',
    title: '4-Day Ol Pejeta & Samburu Safari',
    days: '4 days',
    place: 'Ol Pejeta Conservancy & Samburu Game Reserve',
    image: `${media}/2025/11/Chimp_Ol_Pejeta_Kenia.jpg`,
    imageAlt: 'A chimpanzee at Ol Pejeta Conservancy',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A four-day Nairobi road safari from Ol Pejeta Conservancy to Samburu, with conservancy and reserve game drives before returning to Nairobi.',
  }),
  sourceSafari({
    slug: '5-day-masai-mara-amboseli-safari',
    title: '5-Day Masai Mara & Amboseli Safari',
    days: '5 days',
    place: 'Masai Mara & Amboseli',
    image: `${media}/2025/11/mara-morning-baloon-and-elephants-650x450.webp`,
    imageAlt: 'A hot-air balloon above the Maasai Mara at sunrise',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A five-day Nairobi road safari linking the Masai Mara and Amboseli, with time for game drives in both reserves and Mount Kilimanjaro views.',
  }),
  sourceSafari({
    slug: '5-day-tsavo-east-west-amboseli-from-nairobi',
    title: '5-Day Tsavo East, Tsavo West & Amboseli Safari from Nairobi',
    days: '5 days',
    place: 'Tsavo East, Tsavo West & Amboseli',
    image: `${media}/2026/06/Tsavo-Elephant2-650x450.webp`,
    imageAlt: 'An elephant on safari in Kenya',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A five-day private road circuit from Nairobi through the sister Tsavo parks and Amboseli, with game drives across all three parks.',
  }),
  sourceSafari({
    slug: '5-day-amboseli-naivasha-masai-mara',
    title: '5-Day Amboseli, Lake Naivasha & Masai Mara Safari',
    days: '5 days',
    place: 'Amboseli, Lake Naivasha & Masai Mara',
    image: `${media}/2025/11/amboseli-national-2-650x450.webp`,
    imageAlt: 'Wildlife in Amboseli National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A five-day Nairobi safari combining Amboseli game drives, Lake Naivasha boat and walking activities, and wildlife viewing in the Masai Mara.',
  }),
  sourceSafari({
    slug: '5-day-ol-pejeta-naivasha-masai-mara',
    title: '5-Day Ol Pejeta, Lake Naivasha & Masai Mara Safari',
    days: '5 days',
    place: 'Ol Pejeta, Lake Naivasha & Masai Mara',
    image: `${media}/2025/11/Chimp_Ol_Pejeta_Kenia.jpg`,
    imageAlt: 'A chimpanzee at Ol Pejeta Conservancy',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A five-day Nairobi road safari visiting Ol Pejeta and the Masai Mara, with Lake Naivasha boat and walking activities along the route.',
  }),
  sourceSafari({
    slug: '5-day-aberdare-nakuru-masai-mara',
    title: '5-Day Aberdare, Lake Nakuru & Masai Mara Safari',
    days: '5 days',
    place: 'Aberdare, Lake Nakuru & Masai Mara',
    image: `${media}/2024/02/Aberdare_Park_entrance-650x450.jpg`,
    imageAlt: 'Entrance to Aberdare National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A five-day Nairobi road safari through Aberdare National Park and Lake Nakuru before continuing to the Masai Mara for game drives.',
  }),
  sourceSafari({
    slug: '5-day-coastal-tsavo-amboseli-safari',
    title: '5-Day Safari from the Beach to Three National Parks',
    days: '5 days',
    place: 'Tsavo West, Amboseli & Tsavo East',
    image: `${media}/2026/06/Tsavo-Elephant2-650x450.webp`,
    imageAlt: 'An elephant on safari in Kenya',
    category: 'Road safari',
    startingPoint: 'Diani & South Coast',
    summary:
      'A five-day coastal road safari through Tsavo West, Amboseli and Tsavo East, ending back on the Malindi and Watamu coast.',
  }),
  sourceSafari({
    slug: '6-day-nakuru-bogoria-naivasha-masai-mara',
    title: '6-Day Lakes Nakuru, Bogoria & Naivasha Safari with Masai Mara',
    days: '6 days',
    place: 'Lake Nakuru, Lake Bogoria, Lake Naivasha & Masai Mara',
    image: `${media}/2026/05/Big-Five-Safaris-3-650x450.webp`,
    imageAlt: 'Wildlife on safari in Kenya',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A six-day Nairobi loop through Lake Nakuru, Lake Bogoria, Lake Naivasha and the Masai Mara, combining Rift Valley lake stops with game drives.',
  }),
  sourceSafari({
    slug: '6-day-five-park-kenya-adventure',
    title: '6-Day Adventure Safari: Explore Five Kenya Parks',
    days: '6 days',
    place: 'Tsavo West, Amboseli, Lake Naivasha, Hell’s Gate & Masai Mara',
    image: `${media}/2026/06/Tsavo-Elephant2-650x450.webp`,
    imageAlt: 'An elephant on safari in Kenya',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A six-day Nairobi road adventure through Tsavo West, Amboseli, Lake Naivasha, Hell’s Gate and the Masai Mara, with game drives and a Hell’s Gate visit.',
  }),
  sourceSafari({
    slug: '6-day-best-of-kenya-amboseli-naivasha-mara',
    title: '6-Day Best of Kenya Safari',
    days: '6 days',
    place: 'Amboseli, Lake Naivasha, Lake Nakuru & Masai Mara',
    image: `${media}/2025/11/amboseli-national-2-650x450.webp`,
    imageAlt: 'Wildlife in Amboseli National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A six-day Nairobi safari linking Amboseli, Lake Naivasha, Lake Nakuru and the Masai Mara, with wildlife drives and boat or walking activities around Naivasha.',
  }),
  sourceSafari({
    slug: '6-day-masai-mara-amboseli-flight-safari',
    title: '6-Day Masai Mara & Amboseli Flight Safari from Nairobi',
    days: '6 days',
    place: 'Amboseli & Masai Mara',
    image: `${media}/2025/11/Air-Safari-650x450.webp`,
    imageAlt: 'A small aircraft ready for an air safari',
    category: 'Air safari',
    startingPoint: 'Nairobi',
    summary:
      'A six-day Nairobi fly-in safari linking Amboseli and the Masai Mara, with game drives in both parks and flights between them.',
  }),
  sourceSafari({
    slug: '6-day-malindi-watamu-tsavo-amboseli-nakuru-mara',
    title: '6-Day Beach-to-Beach Safari: Malindi/Watamu & Four Parks',
    days: '6 days',
    place: 'Malindi, Watamu, Tsavo East, Amboseli, Lake Nakuru & Masai Mara',
    image: `${media}/2025/11/elephant-heard-grazing-edition-650x450.webp`,
    imageAlt: 'An elephant herd grazing in Tsavo East',
    category: 'Air safari',
    startingPoint: 'Malindi & Watamu',
    summary:
      'A six-day safari from the Malindi and Watamu coast through Tsavo East, Amboseli, Lake Nakuru and the Masai Mara, with road travel between parks and a Nairobi-to-Mombasa flight back to the coast.',
  }),
  sourceSafari({
    slug: '6-day-diani-drive-fly-four-parks',
    title: '6-Day Beach-to-Beach Drive/Fly Safari',
    days: '6 days',
    place: 'Diani, Tsavo East, Amboseli, Lake Nakuru & Masai Mara',
    image: `${media}/2025/11/Air-Safari-650x450.webp`,
    imageAlt: 'A small aircraft ready for an air safari',
    category: 'Air safari',
    startingPoint: 'Diani & South Coast',
    summary:
      'A six-day Diani drive-and-fly safari through Tsavo East, Amboseli, Lake Nakuru and the Masai Mara, returning to the coast by air from Nairobi.',
  }),
  sourceSafari({
    slug: '7-day-amboseli-naivasha-nakuru-masai-mara',
    title: '7-Day Amboseli, Naivasha, Nakuru & Masai Mara Safari',
    days: '7 days',
    place: 'Amboseli, Lake Naivasha, Lake Nakuru & Masai Mara',
    image: `${media}/2025/11/amboseli-national-2-650x450.webp`,
    imageAlt: 'Wildlife in Amboseli National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A seven-day Nairobi road safari through Amboseli, Lake Naivasha, Lake Nakuru and the Masai Mara, with time for game drives and lake activities.',
  }),
  sourceSafari({
    slug: '7-day-samburu-aberdare-lakes-mara-safari',
    title: '7-Day Samburu, Aberdares, Lakes & Masai Mara Safari',
    days: '7 days',
    place: 'Samburu, Aberdare, Lake Nakuru, Lake Naivasha & Masai Mara',
    image: `${media}/2024/02/Aberdare_Park_entrance-650x450.jpg`,
    imageAlt: 'Entrance to Aberdare National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A seven-day Nairobi circuit from Samburu through Aberdare, Lake Nakuru and Lake Naivasha to the Masai Mara, with game drives and a Naivasha boat safari.',
  }),
  sourceSafari({
    slug: '7-day-diani-fly-drive-six-parks',
    title: '7-Day Fly/Drive Safari from Diani Beach to Six Parks',
    days: '7 days',
    place: 'Diani, Tsavo East, Amboseli, Lake Naivasha, Hell’s Gate, Lake Nakuru & Masai Mara',
    image: `${media}/2025/11/Air-Safari-650x450.webp`,
    imageAlt: 'A small aircraft ready for an air safari',
    category: 'Air safari',
    startingPoint: 'Diani & South Coast',
    summary:
      'A seven-day fly-and-drive journey from Diani through Tsavo East, Amboseli, Lake Naivasha, Hell’s Gate, Lake Nakuru and the Masai Mara, returning to the coast by air.',
  }),
  sourceSafari({
    slug: '8-day-five-park-kenya-safari',
    title: '8-Day Kenya Safari Tour: Explore Five National Parks',
    days: '8 days',
    place: 'Amboseli, Lake Naivasha, Lake Nakuru & Masai Mara',
    image: `${media}/2025/11/amboseli-national-park-650x450.webp`,
    imageAlt: 'The open plains of Amboseli National Park',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'An eight-day Nairobi road safari through Amboseli, Lake Naivasha, Lake Nakuru and the Masai Mara, with extended game viewing in the Mara.',
  }),
  sourceSafari({
    slug: '8-day-explorer-samburu-nakuru-naivasha-mara',
    title: '8-Day Explorer Safari: Samburu, Lakes & Masai Mara',
    days: '8 days',
    place: 'Samburu, Lake Nakuru, Lake Naivasha & Masai Mara',
    image: `${media}/2025/11/Chimp_Ol_Pejeta_Kenia.jpg`,
    imageAlt: 'A chimpanzee at Ol Pejeta Conservancy',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'An eight-day Nairobi road safari through Samburu, Lake Nakuru and Lake Naivasha to the Masai Mara, with full days for wildlife viewing.',
  }),
  sourceSafari({
    slug: '9-day-samburu-ol-pejeta-aberdare-lakes-mara',
    title: '9-Day Samburu, Ol Pejeta, Aberdare & Rift Valley Safari',
    days: '9 days',
    place: 'Samburu, Ol Pejeta, Aberdare, Lake Nakuru, Lake Bogoria, Lake Naivasha & Masai Mara',
    image: `${media}/2025/11/Chimp_Ol_Pejeta_Kenia.jpg`,
    imageAlt: 'A chimpanzee at Ol Pejeta Conservancy',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A nine-day Nairobi circuit through Samburu, Ol Pejeta, Aberdare, Lake Nakuru, Lake Bogoria and Lake Naivasha before reaching the Masai Mara.',
  }),
  sourceSafari({
    slug: '9-day-eight-park-classic-kenya-safari',
    title: '9-Day, 8-Park Classic Kenya Safari',
    days: '9 days',
    place: 'Tsavo East, Tsavo West, Amboseli, Lake Naivasha, Hell’s Gate, Lake Nakuru & Masai Mara',
    image: `${media}/2026/06/Tsavo-Elephant2-650x450.webp`,
    imageAlt: 'An elephant on safari in Kenya',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A nine-day Nairobi road safari through Tsavo East, Tsavo West, Amboseli, the Rift Valley lakes and the Masai Mara, including Hell’s Gate and a Crescent Island walk.',
  }),
  sourceSafari({
    slug: '10-day-best-of-kenya-safari',
    title: 'The Best of Kenya Safari',
    days: '10 days',
    place: 'Ol Pejeta, Samburu, Lake Bogoria, Lake Naivasha & Masai Mara',
    image: `${media}/2025/11/Chimp_Ol_Pejeta_Kenia.jpg`,
    imageAlt: 'A chimpanzee at Ol Pejeta Conservancy',
    category: 'Road safari',
    startingPoint: 'Nairobi',
    summary:
      'A ten-day Nairobi-return safari from Ol Pejeta to Samburu and the Rift Valley lakes, ending with several days of game viewing in the Masai Mara.',
  }),
]

function slugFromUrl(url: string) {
  return new URL(url).pathname.split('/').filter(Boolean).at(-1) ?? ''
}

export const staticSafaris: SafariSeed[] = safariSeeds.map((safari) => ({
  ...safari,
  slug: safari.slug ?? slugFromUrl(safari.url),
}))

export const staticDestinations: DestinationCard[] = [
  {
    slug: 'maasai-mara',
    name: 'Maasai Mara',
    detail: 'Big skies & the Big Five',
    summary: 'Explore the Maasai Mara National Reserve, where vast savannahs and rich wildlife make every game drive feel different. Plan a private Kenya safari with a local team and choose the pace, dates, and details that suit your journey.',
    image: `${media}/2025/12/masaai-mara.jpg`,
    imageAlt: 'Golden grasslands of the Maasai Mara',
    className: 'destination-mara',
  },
  {
    slug: 'amboseli',
    name: 'Amboseli',
    detail: 'Elephants beneath Kilimanjaro',
    summary: 'Discover Amboseli National Park beneath views of Mount Kilimanjaro. Its open plains and wetlands offer a distinctive setting for wildlife viewing, with elephants among the animals visitors hope to see.',
    image: `${media}/2025/11/Amboseli-National-Park.jpg`,
    imageAlt: 'Wildlife in Amboseli National Park',
    className: 'destination-amboseli',
  },
  {
    slug: 'tsavo',
    name: 'Tsavo',
    detail: 'A wild, wide-open wilderness',
    summary: 'Discover Tsavo’s broad landscapes, red earth, and far-reaching horizons. Tsavo East and Tsavo West each bring a different character to a Kenya safari, with room for unhurried game drives and varied scenery.',
    image: `${media}/2025/11/Tsavo-National-Park.jpg`,
    imageAlt: 'The wild landscape of Tsavo',
    className: 'destination-tsavo',
  },
  {
    slug: 'ol-pejeta',
    name: 'Ol Pejeta',
    detail: 'A sanctuary worth protecting',
    summary: 'Visit Ol Pejeta Conservancy in Kenya’s Laikipia region for a safari shaped by wildlife viewing and conservation. Our team can help you explore available itineraries and plan a visit around your travel dates.',
    image: `${media}/2025/11/Chimp_Ol_Pejeta_Kenia.jpg`,
    imageAlt: 'Wildlife at Ol Pejeta Conservancy',
    className: 'destination-olpejeta',
  },
]
