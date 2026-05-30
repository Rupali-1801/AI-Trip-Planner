export const SelectTravelesList = [
  {
    id: 1,
    title: 'Just Me',
    desc: 'A sole travels in exploration',
    icon: '👤',
    people: '1'
  },

  {
    id: 2,
    title: 'A Couple',
    desc: 'Two travels in tandem',
    icon: '❤️',
    people: '2 people'
  },

  {
    id: 3,
    title: 'Family',
    desc: 'A group of fun loving adv',
    icon: '👶',
    people: '3 to 5 People'
  },

  {
    id: 4,
    title: 'Friends',
    desc: 'A bunch of thrill-seekes',
    icon: '👥',
    people: '5 to 10 People'
  },
];

export const SelectBudgetOptions = [
  {
    id: 1,
    title: 'Cheap',
    desc: 'Stay conscious of costs',
    icon: '💸',
    hotelPrice: 1000,
    foodPrice: 500,
    travelPrice: 800,
  },

  {
    id: 2,
    title: 'Moderate',
    desc: 'Keep cost on the average side',
    icon: '⭐',
    hotelPrice: 3000,
    foodPrice: 1200,
    travelPrice: 2000,
  },

  {
    id: 3,
    title: 'Luxury',
    desc: 'Dont worry about costs',
    icon: '💎',
    hotelPrice: 7000,
    foodPrice: 3000,
    travelPrice: 5000,
  },
];

// export const AI_PROMPT =
//   "Generate Travel Plan for Location: {location}, for {totalDays} Days for {traveler} with a {budget} budget. " +
//   "Give me a JSON object with the following schema: " +
//   "{ \"hotels\": [ { \"hotelName\": \"\", \"hotelAddress\": \"\", \"price\": \"\", \"hotelImageUrl\": \"\", \"geoCoordinates\": \"\", \"rating\": \"\", \"description\": \"\" } ], " +
//   "\"itinerary\": [ { \"day\": \"Day 1\", \"plan\": [ { \"placeName\": \"\", \"placeDetails\": \"\", \"placeImageUrl\": \"\", \"geoCoordinates\": \"\", \"ticketPricing\": \"\", \"timeToTravel\": \"\", \"timeToVisit\": \"\" } ] } ] }. " +
//   "Only provide the raw JSON object, no markdown code blocks.";


export const AI_PROMPT =
  "Generate Travel Plan for Location: {location}, for {totalDays} Days for {traveler} with a {budget} budget. " +

  "IMPORTANT: Return ONLY valid JSON. Do not include text, explanation, or markdown." +

  "Give me a JSON object with the following schema: " +

  "{ \"hotels\": [ " +
  "{ \"hotelName\": \"\", \"hotelAddress\": \"\", \"price\": \"\", \"rating\": \"\", \"description\": \"\" } " +
  "], " +

  "\"itinerary\": [ " +
  "{ \"day\": \"Day 1\", \"plan\": [ " +
  "{ \"placeName\": \"\", \"placeDetails\": \"\", \"placeImageUrl\": \"\", \"geoCoordinates\": \"\", \"ticketPricing\": \"\", \"timeToTravel\": \"\", \"timeToVisit\": \"\" } " +
  "] } " +
  "] }." +

  "RULES FOR HOTELS: " +
  "- Provide EXACTLY 5 hotels " +
  "- All hotels must be DIFFERENT " +
  "- Use REAL hotel names (not Hotel 1, Hotel A) " +
  "- Include budget, mid-range, and luxury hotels " +
  "- Do NOT repeat hotels";


