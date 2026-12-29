import {ConferenceInfo, UniversityProfile} from './models';

/**
 * Verified public institutional facts for Pandit Shambhu Nath Shukla University (PTSNSU), Shahdol.
 * All dynamic conference edition fields, tracks, dates, speakers, committees, schedules,
 * fees, announcements, sponsors, downloads, and FAQs intentionally remain empty/null
 * until supplied by the connected backend database or API.
 */
export const VERIFIED_UNIVERSITY_PROFILE: UniversityProfile = {
  name: 'Pandit Shambhu Nath Shukla University',
  shortName: 'PTSNSU',
  hindiName: 'पंडित शंभूनाथ शुक्ल विश्वविद्यालय, शहडोल',
  originYear: 1956,
  universityAct: 'M.P. Act No. 28 of 2016',
  upgradedYear: 2016,
  namedAfter:
    'Pandit Shambhu Nath Shukla, freedom fighter and the first Chief Minister of erstwhile Vindhya Pradesh',
  locationSummary: 'Shahdol, Madhya Pradesh — 484001',
  description:
    'Originating in 1956 as Govt. Pandit Shambhunath Shukla College (formerly affiliated with Awadhesh Pratap Singh University, Rewa), the institution was upgraded by the Government of Madhya Pradesh into a full-fledged State University in 2016 to advance higher education and scientific research across the Shahdol division.',
  campuses: [
    {
      id: 'nawalpur',
      name: 'New Nawalpur Campus',
      address: 'Near Sarfa Dam Road, Nawalpur, Shahdol, Madhya Pradesh – 484001',
      areaAcres: 50,
      distanceFromRailwayKm: '11–12 km from Shahdol Railway Station (SDL)',
      distanceFromBusStandKm: '11 km from New Bus Stand, Shahdol',
      notes:
        'Primary modern administrative and academic campus housing newer university blocks and auditorium infrastructure.',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Pandit+Shambhunath+Shukla+University+Nawalpur+Shahdol',
    },
    {
      id: 'city',
      name: 'Old City Campus',
      address: 'Near Kotwali Thana / MPEB Colony, Shahdol, Madhya Pradesh – 484001',
      areaAcres: 26,
      distanceFromRailwayKm: '2.5 km from Shahdol Railway Station (SDL)',
      distanceFromBusStandKm: '2.7 km from New Bus Stand, Shahdol',
      notes:
        'Historic city campus accommodating legacy academic departments, libraries, laboratories, hostels, and sports grounds.',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Pandit+Shambhunath+Shukla+College+Kotwali+Road+Shahdol',
    },
  ],
  leadership: [
    {
      role: 'Chancellor (Ex-Officio)',
      name: 'Governor of Madhya Pradesh',
    },
    {
      role: 'Vice-Chancellor',
      name: 'Prof. Ram Shankar',
      email: 'vc@ptsnsuniversity.ac.in',
    },
    {
      role: 'Registrar',
      name: 'Prof. Ashish Tiwari',
      email: 'registrar@psnsu.ac.in',
      phone: '07652-240900',
    },
  ],
  departments: [
    'Computer Science',
    'Physics',
    'Chemistry',
    'Mathematics',
    'Botany',
    'Zoology',
    'Bio-Technology & Bio-Chemistry',
    'Geology',
    'English',
    'Hindi',
  ],
  contacts: {
    officialWebsite: 'https://ptsnsuniversity.ac.in',
    generalPhones: ['07652-240917', '07652-299076'],
    registrarPhone: '07652-240900',
    admissionHelpline: ['7223828512', '7052101786'],
    admissionHelplineHours: 'Mon–Sat, 10:00 AM – 5:00 PM IST',
    generalEmails: ['ptsnsuniversity@gmail.com', 'info@psnsu.ac.in'],
    vcEmail: 'vc@ptsnsuniversity.ac.in',
    registrarEmail: 'registrar@psnsu.ac.in',
  },
  travel: [
    {
      mode: 'Rail',
      hubName: 'Shahdol Railway Station',
      code: 'SDL',
      distance: '2.5 km (City Campus) · 11–12 km (Nawalpur Campus)',
      duration: '10–25 min by local auto or cab',
      details:
        'Located on the Katni–Bilaspur section of the South East Central Railway with direct trains from Jabalpur, Bhopal, Indore, Delhi, Bilaspur, Raipur, and Nagpur.',
    },
    {
      mode: 'Air',
      hubName: 'Jabalpur Airport (Dumna)',
      code: 'JLR',
      distance: '140–190 km by road',
      duration: '4–5 hours via NH road or connecting rail from JBP',
      details:
        'Nearest commercial airport with flights from Delhi, Mumbai, and Hyderabad. Alternate airports include Khajuraho (HJR, ~280 km) and Raipur (RPR, ~300 km).',
    },
    {
      mode: 'Road',
      hubName: 'New Bus Stand, Shahdol',
      distance: '2.7 km (City Campus) · 11 km (Nawalpur Campus)',
      duration: '10–25 min local transit',
      details:
        'Connected by state highways and frequent inter-city buses from Jabalpur, Katni, Rewa, Satna, and Umaria.',
    },
  ],
  nearbyPlaces: [
    {
      name: 'Virateshwar Temple, Sohagpur',
      distance: '2–3 km from Shahdol city',
      travelTime: '10–15 min',
      description: 'Historic Kalachuri-era Shiva temple celebrated for its carved stone architecture.',
    },
    {
      name: 'Bansagar Dam & Reservoir',
      distance: 'Shahdol region, Son River',
      travelTime: 'Day excursion',
      description: 'Major multipurpose dam and scenic reservoir basin along the Son River.',
    },
    {
      name: 'Bandhavgarh National Park',
      distance: '85–96 km',
      travelTime: '2–2.5 hours by road',
      description: 'Renowned wildlife sanctuary in Madhya Pradesh with notable Bengal tiger density.',
    },
    {
      name: 'Amarkantak (Maikal Hills)',
      distance: '80–105 km',
      travelTime: '2–3 hours by road',
      description: 'Pilgrimage town and forested plateau at the origin of the Narmada, Sone, and Johilla rivers.',
    },
  ],
};

export const UNCONFIGURED_CONFERENCE_INFO: ConferenceInfo = {
  acronym: null,
  editionTitle: null,
  subtitle: null,
  datesDisplay: null,
  mode: null,
  venueHall: null,
  ieeeRecordNumber: null,
  isbn: null,
  submissionPortalStatus: null,
  publisherNote: null,
  themeStatement: null,
};
