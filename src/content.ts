export const APP_LOGIN_URL =
  import.meta.env.VITE_APP_LOGIN_URL || 'https://chitcare.buildnexdev.in/login';

export const PLAY_STORE_URL = '#app';

export const COMPANY_LOGO = '/brand/chit-solution-logo.png';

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
  name: 'Chit Solution',
  legal: 'Chit Solution Chit Funds',
  tagline: 'Save with a group. Grow with trust.',
  contactName: 'P Vishal',
  phone: '7010091578',
  phoneDisplay: '+91 70100 91578',
  email: 'pvishaltrp@gmail.com',
  hours: 'Mon–Sat, 9:00 am – 7:00 pm',
  address: 'Chennai · Coimbatore · Tiruchirappalli',
};

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'schemes', label: 'Schemes' },
  { id: 'how', label: 'How it works' },
  { id: 'about', label: 'About' },
  { id: 'app', label: 'Member app' },
  { id: 'join', label: 'Contact' },
] as const;

export const stats = [
  { value: 15, suffix: '+', label: 'Years of trust' },
  { value: 5000, suffix: '+', label: 'Chits completed' },
  { value: 1200, suffix: '+', label: 'Happy families' },
  { value: 8, suffix: '', label: 'Flexible plans' },
];

export const schemes = [
  {
    months: 12,
    value: '₹75,000',
    contribution: '₹65,750',
    bonus: '₹9,250',
    monthly: '₹5,480',
  },
  {
    months: 12,
    value: '₹1,50,000',
    contribution: '₹1,31,500',
    bonus: '₹18,500',
    monthly: '₹10,960',
    popular: true,
  },
  {
    months: 12,
    value: '₹3,00,000',
    contribution: '₹2,63,000',
    bonus: '₹37,000',
    monthly: '₹21,920',
  },
  {
    months: 20,
    value: '₹1,00,000',
    contribution: '₹83,900',
    bonus: '₹16,100',
    monthly: '₹4,195',
  },
  {
    months: 20,
    value: '₹5,00,000',
    contribution: '₹4,19,500',
    bonus: '₹80,500',
    monthly: '₹20,975',
  },
  {
    months: 20,
    value: '₹10,00,000',
    contribution: '₹8,39,000',
    bonus: '₹1,61,000',
    monthly: '₹41,950',
  },
];

export const steps = [
  {
    n: '01',
    title: 'Choose a scheme',
    text: 'Pick a 12 or 20 month plan that matches a wedding, education, home, or business goal.',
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
    title: 'Registered & transparent',
    text: 'Auctions, receipts, and payouts stay on record. No side books, no surprise cuts.',
  },
  {
    title: 'Flexible collections',
    text: 'Daily, weekly, and monthly cycles so shopkeepers and salaried members can both stay regular.',
  },
  {
    title: 'Member app',
    text: 'See your groups, dues, collections, and receipts on your phone — read only, always with you.',
  },
  {
    title: 'Fair auctions',
    text: 'Every member gets a turn. Prize money is released on the committed date.',
  },
  {
    title: 'Branch support',
    text: 'Staff who know chit operations, not a call centre reading a script.',
  },
  {
    title: 'Clear at maturity',
    text: 'What you paid, what you received, and what is still due — visible in one place.',
  },
];

export const stories = [
  {
    quote:
      'The 2 lakh scheme covered my brother’s wedding without a bank loan. Payout came on the date they promised.',
    name: 'Swaminathan',
    place: 'Member, 2 years',
  },
  {
    quote:
      'Daily collection suited my shop. I could see every receipt in the app instead of hunting for paper.',
    name: 'Prabakaran',
    place: 'Member, daily scheme',
  },
  {
    quote:
      'Staff explained the auction without rushing. I joined a second group after the first matured cleanly.',
    name: 'Saranya',
    place: 'Member, 12-month plan',
  },
];
