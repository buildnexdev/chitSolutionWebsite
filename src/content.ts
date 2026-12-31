export const APP_LOGIN_URL =
  import.meta.env.VITE_APP_LOGIN_URL || 'https://chitcare.buildnexdev.in/login';

export const PLAY_STORE_URL = '#app';

export const COMPANY_LOGO = '/brand/sai-chit-funds-logo.svg';

export const photos = {
  hero: '/images/chit/hero-family.jpg',
  coins: '/images/chit/rupees-coins.jpg',
  auction: '/images/chit/group-auction.jpg',
  branch: '/images/chit/branch-counter.jpg',
  app: '/images/chit/member-app.jpg',
};

export const footerPhotos = [
  '/images/chit/footer-passbook.jpg',
  '/images/chit/footer-shop.jpg',
  '/images/chit/footer-gold.jpg',
  '/images/chit/footer-collection.jpg',
] as const;

export const stepPhotos = [photos.coins, photos.auction, photos.branch, photos.app] as const;

export const company = {
  name: 'SAI CHIT FUNDS',
  legal: 'SAI CHIT FUNDS PVT LTD',
  tagline: 'Trust • Transparency • Growth',
  slogan: 'Your Savings, Our Responsibility.',
  promise: 'Your Savings, Our Responsibility. Your Trust, Our Strength.',
  philosophy: 'Your Savings, Our Responsibility. Your Trust, Our Strength.',
  contactName: 'SAI CHIT FUNDS PVT LTD',
  phone: '9344971578',
  phoneDisplay: '+91 93449 71578',
  email: 'info@saichitfunds.com',
  hours: 'Mon–Sat, 9:00 am – 7:00 pm',
  address: 'Thuraiyur, Trichy District, Tamil Nadu',
  city: 'Thuraiyur, Tamil Nadu',
};

export type Lang = 'en' | 'ta';

export const nav = [
  { id: 'home', en: 'Home', ta: 'முகப்பு' },
  { id: 'about', en: 'About Us', ta: 'எங்களைப் பற்றி' },
  { id: 'schemes', en: 'Chit Schemes', ta: 'சீட்டு திட்டங்கள்' },
  { id: 'app', en: 'Member Services', ta: 'உறுப்பினர் சேவை' },
  { id: 'notices', en: 'Notices', ta: 'அறிவிப்புகள்' },
  { id: 'join', en: 'Contact Us', ta: 'தொடர்பு' },
] as const;

export const copy = {
  en: {
    staffLogin: 'Staff login',
    memberLogin: 'Member login',
    joinNow: 'Join now',
    enquire: 'Enquire Now',
    viewDetails: 'View Details',
    getInTouch: 'Get in Touch',
    heroKicker: 'Trusted chit funds',
    heroTitle: 'Your Savings, Our Responsibility.',
    heroLead:
      'Building financial confidence through disciplined savings and transparent chit fund services.',
    heroTitle2: 'Pay the way you earn. Collect on time.',
    heroLead2:
      'Join a group that matches your goal — from ₹1 lakh to ₹10 lakh — with staff who know chit operations.',
    viewGroups: 'View groups',
    howWorks: 'How a chit works',
    aboutKicker: 'About Us',
    aboutTitle: 'SAI CHIT FUNDS PVT LTD',
    aboutBody: [
      'SAI CHIT FUNDS PVT LTD is committed to providing reliable, transparent and customer-focused chit fund services. Our aim is to encourage disciplined savings and provide financial opportunities that support the needs and aspirations of individuals and families.',
      'We believe that financial growth begins with trust, commitment and responsible financial management. By following ethical business practices, maintaining transparent transactions and prioritising customer satisfaction, we strive to build long-lasting relationships with our members.',
      'Our focus is to make chit fund services simple, accessible and convenient for everyone, particularly individuals and families in local communities.',
      'At SAI CHIT FUNDS PVT LTD, we believe that every saving matters and every customer’s trust is valuable.',
    ],
    commitmentTitle: 'Our Commitment',
    commitment: [
      'Transparent and fair chit fund operations.',
      'Customer-oriented financial services.',
      'Encouragement of disciplined savings.',
      'Responsible and professional management.',
      'Ethical business practices and regulatory compliance.',
      'Long-term relationships built on trust.',
    ],
    philosophyTitle: 'Our Philosophy',
    visionKicker: 'Our Vision',
    vision:
      'To become a trusted and leading chit fund company by empowering individuals and families through disciplined savings, financial opportunities, and transparent financial services.',
    visionShort: 'To become a trusted name in transparent and responsible chit fund services.',
    missionKicker: 'Our Mission',
    mission: [
      {
        title: 'Customer Trust',
        text: 'Build long-term relationships through honesty, integrity and reliability.',
      },
      {
        title: 'Financial Security',
        text: 'Encourage systematic savings and responsible financial planning.',
      },
      {
        title: 'Transparency',
        text: 'Maintain clear, fair and transparent chit fund operations.',
      },
      {
        title: 'Customer Satisfaction',
        text: 'Provide reliable, timely and customer-friendly services.',
      },
      {
        title: 'Community Development',
        text: 'Support the financial growth of individuals, families and local communities.',
      },
      {
        title: 'Professional Excellence',
        text: 'Follow ethical business practices and all applicable legal and regulatory requirements.',
      },
    ],
    valuesKicker: 'Our Core Values',
    values: [
      { title: 'Trust', text: 'Building lasting relationships.' },
      { title: 'Transparency', text: 'Clear and honest transactions.' },
      { title: 'Integrity', text: 'Ethical business practices.' },
      { title: 'Growth', text: 'Growing together with customers.' },
    ],
    whyTitle: 'Why Choose Us?',
    why: [
      'Transparent & Fair Process',
      'Secure & Reliable',
      'Customer Friendly Service',
      'Competitive Benefits',
      'On-Time Support',
    ],
    whyGrow: 'Grow Together with Sai Chit Funds…',
    trustPills: [
      '100% Trust',
      'Transparent Operations',
      'Customer First',
      'Sustainable Growth',
    ],
    schemesKicker: 'Our Chit Schemes',
    schemesLead: 'Chit values and monthly instalments. Live groups listed below are the same groups from our office.',
    liveGroupsTitle: 'Groups open to join',
    liveGroupsEmpty:
      'No live groups are listed yet. In staff Chit Group, turn Website On for a group — it appears here.',
    customScheme: 'Custom Schemes',
    customSchemeText: 'for your needs',
    howKicker: 'How it works',
    howTitle: 'Four steps. No mystery.',
    noticesKicker: 'Notices',
    noticesTitle: 'Office notices',
    noticesBody: 'Auction dates and office notices will be published here. Please check with the Thuraiyur office for the latest schedule.',
    appKicker: 'Member Services',
    appTitle: 'Forms, notices and your chit on the phone',
    appLead:
      'Sign in with your registered mobile number. See groups, collections, dues, payment receipts, and your profile.',
    appCta: 'Member login',
    contactKicker: 'Contact Us',
    contactTitle: 'Share your details. We will call you about the group.',
    contactOffice: 'Our Office',
    thanks: 'Thank you. A counsellor will call you on the number you shared.',
    footerLine: 'Trust • Transparency • Growth',
  },
  ta: {
    staffLogin: 'பணியாளர் உள்நுழைவு',
    memberLogin: 'உறுப்பினர் உள்நுழைவு',
    joinNow: 'இப்போதே சேர',
    enquire: 'விசாரிக்கவும்',
    viewDetails: 'விவரம்',
    getInTouch: 'தொடர்பு கொள்ள',
    heroKicker: 'நம்பகமான சீட்டு நிதி',
    heroTitle: 'உங்கள் சேமிப்பு, எங்கள் பொறுப்பு.',
    heroLead:
      'திட்டமிட்ட சேமிப்பு மற்றும் வெளிப்படையான சீட்டு சேவைகள் மூலம் நிதி நம்பிக்கையை உருவாக்குகிறோம்.',
    heroTitle2: 'நீங்கள் சம்பாதிக்கும் விதத்தில் செலுத்துங்கள்.',
    heroLead2: '₹1 லட்சம் முதல் ₹10 லட்சம் வரை உங்கள் இலக்கிற்கு ஏற்ற குழுவில் சேருங்கள்.',
    viewGroups: 'குழுக்களைப் பார்க்க',
    howWorks: 'சீட்டு எப்படி வேலை செய்கிறது',
    aboutKicker: 'எங்களைப் பற்றி',
    aboutTitle: 'SAI CHIT FUNDS PVT LTD',
    aboutBody: [
      'SAI CHIT FUNDS PVT LTD நம்பகமான, வெளிப்படையான மற்றும் வாடிக்கையாளர் மைய சீட்டு சேவைகளை வழங்குவதில் உறுதியாக உள்ளது. தனிநபர்கள் மற்றும் குடும்பங்களின் தேவைகளுக்கு ஆதரவாக திட்டமிட்ட சேமிப்பையும் நிதி வாய்ப்புகளையும் ஊக்குவிப்பதே எங்கள் நோக்கம்.',
      'நம்பிக்கை, அர்ப்பணிப்பு மற்றும் பொறுப்பான நிதி நிர்வாகத்திலிருந்தே நிதி வளர்ச்சி தொடங்குகிறது என்று நாங்கள் நம்புகிறோம். நெறிமுறை வணிக நடைமுறைகள், வெளிப்படையான பரிவர்த்தனைகள் மற்றும் வாடிக்கையாளர் திருப்தியை முன்னிறுத்தி நீண்டகால உறவுகளை உருவாக்குகிறோம்.',
      'குறிப்பாக உள்ளூர் சமூகங்களில் உள்ள தனிநபர்கள் மற்றும் குடும்பங்களுக்கு சீட்டு சேவைகளை எளிதாகவும் அணுகக்கூடியதாகவும் ஆக்குவதே எங்கள் கவனம்.',
      'SAI CHIT FUNDS PVT LTD-இல் ஒவ்வொரு சேமிப்பும் முக்கியம், ஒவ்வொரு வாடிக்கையாளரின் நம்பிக்கையும் விலைமதிப்பற்றது.',
    ],
    commitmentTitle: 'எங்கள் உறுதிமொழி',
    commitment: [
      'வெளிப்படையான மற்றும் நியாயமான சீட்டு நடைமுறைகள்.',
      'வாடிக்கையாளர் மைய நிதிச் சேவைகள்.',
      'திட்டமிட்ட சேமிப்பை ஊக்குவித்தல்.',
      'பொறுப்பான மற்றும் தொழில்முறை நிர்வாகம்.',
      'நெறிமுறை வணிகம் மற்றும் சட்ட இணக்கம்.',
      'நம்பிக்கையில் கட்டப்பட்ட நீண்டகால உறவுகள்.',
    ],
    philosophyTitle: 'எங்கள் தத்துவம்',
    visionKicker: 'நமது நோக்கம்',
    vision:
      'திட்டமிட்ட சேமிப்பு, வெளிப்படையான சீட்டு நடைமுறைகள் மற்றும் நம்பகமான நிதிச் சேவைகள் மூலம் தனிநபர்கள் மற்றும் குடும்பங்களின் நிதி வளர்ச்சிக்கு உறுதுணையாக இருந்து, முன்னணி நம்பகமான சீட்டு நிறுவனமாக உருவெடுப்பதே எங்கள் நோக்கம்.',
    visionShort: 'வெளிப்படையான, நம்பகமான சீட்டு சேவையில் முன்னணி நிறுவனமாக வளர்வது.',
    missionKicker: 'நமது செயல்பாட்டு இலக்கு',
    mission: [
      {
        title: 'வாடிக்கையாளர் நம்பிக்கை',
        text: 'நேர்மை, நேர்மை மற்றும் நம்பகத்தன்மை மூலம் நீண்டகால உறவுகளை உருவாக்குதல்.',
      },
      {
        title: 'நிதிப் பாதுகாப்பு',
        text: 'முறையான சேமிப்பு மற்றும் பொறுப்பான நிதித் திட்டமிடலை ஊக்குவித்தல்.',
      },
      {
        title: 'வெளிப்படைத்தன்மை',
        text: 'தெளிவான, நியாயமான மற்றும் வெளிப்படையான சீட்டு நடைமுறைகள்.',
      },
      {
        title: 'வாடிக்கையாளர் திருப்தி',
        text: 'நம்பகமான, உரிய நேர மற்றும் நட்பான சேவைகள்.',
      },
      {
        title: 'சமூக வளர்ச்சி',
        text: 'தனிநபர்கள், குடும்பங்கள் மற்றும் உள்ளூர் சமூகங்களின் நிதி வளர்ச்சிக்கு ஆதரவு.',
      },
      {
        title: 'தொழில்முறை சிறப்பு',
        text: 'நெறிமுறை வணிகம் மற்றும் அனைத்து சட்ட விதிகளையும் பின்பற்றுதல்.',
      },
    ],
    valuesKicker: 'எங்கள் அடிப்படை மதிப்புகள்',
    values: [
      { title: 'நம்பிக்கை', text: 'நீடித்த உறவுகளை உருவாக்குதல்.' },
      { title: 'வெளிப்படைத்தன்மை', text: 'தெளிவான மற்றும் நேர்மையான பரிவர்த்தனைகள்.' },
      { title: 'நேர்மை', text: 'நெறிமுறை வணிக நடைமுறைகள்.' },
      { title: 'வளர்ச்சி', text: 'வாடிக்கையாளர்களுடன் சேர்ந்து வளர்தல்.' },
    ],
    whyTitle: 'ஏன் எங்களைத் தேர்வு செய்ய வேண்டும்?',
    why: [
      'வெளிப்படையான மற்றும் நியாயமான செயல்முறை',
      'பாதுகாப்பான மற்றும் நம்பகமானது',
      'வாடிக்கையாளர் நட்பு சேவை',
      'போட்டி நன்மைகள்',
      'உரிய நேர ஆதரவு',
    ],
    whyGrow: 'Sai Chit Funds உடன் சேர்ந்து வளருங்கள்…',
    trustPills: ['100% நம்பிக்கை', 'வெளிப்படையான செயல்பாடு', 'வாடிக்கையாளர் முதல்', 'நிலையான வளர்ச்சி'],
    schemesKicker: 'எங்கள் சீட்டு திட்டங்கள்',
    schemesLead: 'சீட்டு தொகை மற்றும் மாத தவணை. கீழே உள்ள நேரடி குழுக்கள் அலுவலக குழுக்களே.',
    liveGroupsTitle: 'சேர திறந்துள்ள குழுக்கள்',
    liveGroupsEmpty: 'இன்னும் நேரடி குழுக்கள் பட்டியலிடப்படவில்லை.',
    customScheme: 'தனிப்பயன் திட்டங்கள்',
    customSchemeText: 'உங்கள் தேவைக்கு',
    howKicker: 'எப்படி வேலை செய்கிறது',
    howTitle: 'நான்கு படிகள். மறைபொருள் இல்லை.',
    noticesKicker: 'அறிவிப்புகள்',
    noticesTitle: 'அலுவலக அறிவிப்புகள்',
    noticesBody: 'ஏலம் தேதிகள் மற்றும் அலுவலக அறிவிப்புகள் இங்கே வெளியிடப்படும். சமீபத்திய அட்டவணைக்கு துறையூர் அலுவலகத்தை அணுகவும்.',
    appKicker: 'உறுப்பினர் சேவை',
    appTitle: 'படிவங்கள், அறிவிப்புகள் மற்றும் உங்கள் சீட்டு உங்கள் கையில்',
    appLead: 'பதிவு செய்த கைபேசி எண்ணில் உள்நுழையவும். குழுக்கள், வசூல், நிலுவை மற்றும் ரசீதுகளைப் பார்க்கவும்.',
    appCta: 'உறுப்பினர் உள்நுழைவு',
    contactKicker: 'தொடர்பு',
    contactTitle: 'உங்கள் விவரங்களைப் பகிரவும். குழு குறித்து நாங்கள் அழைப்போம்.',
    contactOffice: 'எங்கள் அலுவலகம்',
    thanks: 'நன்றி. நீங்கள் கொடுத்த எண்ணில் ஆலோசகர் அழைப்பார்.',
    footerLine: 'நம்பிக்கை • வெளிப்படைத்தன்மை • வளர்ச்சி',
  },
} as const;

export const sampleSchemes = [
  {
    value: '₹1,00,000',
    members: 20,
    months: 20,
    monthly: '₹5,000',
  },
  {
    value: '₹5,00,000',
    members: 20,
    months: 25,
    monthly: '₹25,000',
  },
  {
    value: '₹10,00,000',
    members: 50,
    months: 30,
    monthly: '₹20,000',
  },
];

export const stats = [
  { value: 100, suffix: '%', label: 'Trust' },
  { value: 4, suffix: '', label: 'Core values' },
  { value: 3, suffix: '', label: 'Scheme sizes' },
  { value: 1, suffix: '', label: 'Office — Thuraiyur' },
];

export const steps = [
  {
    n: '01',
    title: 'Choose a scheme',
    text: 'Pick a plan that matches a wedding, education, home, or business goal.',
  },
  {
    n: '02',
    title: 'Join the group',
    text: 'Complete a short enrolment. Your ticket number and payment cycle are confirmed in writing.',
  },
  {
    n: '03',
    title: 'Pay on your rhythm',
    text: 'Daily, weekly, or monthly collections — cash, UPI, or transfer — through branch or the member app.',
  },
  {
    n: '04',
    title: 'Auction and receive',
    text: 'Bid in a transparent auction when you need funds, or wait till maturity for the full benefit.',
  },
];

export const advantages = [
  {
    title: 'Transparent & fair',
    text: 'Auctions, receipts, and payouts stay on record. No side books, no surprise cuts.',
  },
  {
    title: 'Secure & reliable',
    text: 'Disciplined savings with staff who know chit operations, not a call centre script.',
  },
  {
    title: 'Customer first',
    text: 'Every saving matters. We keep members informed on groups, dues, and receipts.',
  },
  {
    title: 'On-time support',
    text: 'Prize money is released on the committed date. Collections are recorded the same day.',
  },
  {
    title: 'Competitive benefits',
    text: 'Schemes from ₹1 lakh to ₹10 lakh, plus custom plans for your need.',
  },
  {
    title: 'Community growth',
    text: 'Built for families and small businesses in Thuraiyur and around Trichy District.',
  },
];

export const stories = [
  {
    quote:
      'The scheme covered a family need without a bank loan. Payout came on the date they promised.',
    name: 'Member',
    place: 'Thuraiyur',
  },
  {
    quote: 'Collections were clear. I could see every receipt instead of hunting for paper.',
    name: 'Member',
    place: 'Trichy District',
  },
  {
    quote: 'Staff explained the auction without rushing. Trust and transparency, as they say.',
    name: 'Member',
    place: 'Tamil Nadu',
  },
];
