/**
 * Projects and their case studies. Facts come from each project's README, code and the résumé.
 * Anything that could not be checked is listed in todo.ts.
 */

export type Shot = {
  /** File name in /public/work without size or extension. */
  file: string
  alt: string
  caption?: string
  width: number
  height: number
}

export type Project = {
  slug: string
  name: string
  kind: string
  status: string
  /** One line for the card. */
  line: string
  /** Opening paragraph and meta description of the case study. */
  summary: string
  /** Colour of the light behind the laptop. */
  tint: string
  /** Screenshot on the laptop. */
  cover: Shot
  /** Screenshot on the phone beside it. */
  phone: Shot
  live?: string
  source?: string
  stack: string[]
  /** Skills the project uses that are not worth listing in its stack, for the skills keyboard. */
  alsoUses?: string[]
  problem: string[]
  role: string[]
  features: { title: string; text: string }[]
  flow: string[]
  challenge: { title: string; text: string[] }
  shots: Shot[]
  learned: string[]
}

export const projects: Project[] = [
  {
    slug: 'cloudvault',
    name: 'CloudVault',
    kind: 'Cloud file storage',
    status: 'Live',
    line: 'Store files, then decide who can open each one and for how long.',
    summary:
      'CloudVault is a cloud storage app for uploading, organising and sharing files, with links that can expire or ask for a password.',
    tint: '#bcdcf5',
    cover: {
      file: 'cloudvault',
      alt: 'CloudVault home page with the line “Your files, tidy, private and easy to share” beside a storage overview',
      width: 1800,
      height: 1125,
    },
    phone: {
      file: 'cloudvault-phone',
      alt: 'CloudVault home page on a phone',
      width: 624,
      height: 1248,
    },
    live: 'https://cloudvault-1-9w0z.onrender.com/',
    source: 'https://github.com/PranavDDabade/cloudvault',
    stack: ['React', 'Node.js', 'Express', 'MongoDB Atlas', 'AWS S3', 'Tailwind CSS', 'JWT', 'Nodemailer'],
    alsoUses: ['REST APIs', 'Render'],
    problem: [
      'Sending a file as an attachment means losing control of it. You can’t take it back, and you can’t see whether anyone opened it.',
      'CloudVault keeps the file in one place and shares access to it, so the owner can set an end date, add a password or turn off downloads.',
    ],
    role: [
      'I built the REST API for uploading, downloading, previewing and sharing files, the sign-in system, and the responsive React dashboard.',
    ],
    features: [
      { title: 'Share links with limits', text: 'Each link can have an expiry date, a password, and downloads on or off.' },
      { title: 'Files and folders', text: 'Upload files up to 100 MB, sort them into folders, star them, or move them to the trash.' },
      { title: 'Accounts', text: 'Email verification, password reset and separate admin access.' },
      { title: 'Storage overview', text: 'A dashboard shows how much space is used and which file types fill it.' },
    ],
    flow: ['React dashboard', 'Express API', 'Sign-in and role check', 'AWS S3'],
    challenge: {
      title: 'Sharing a private file without making it public',
      text: [
        'A share link has to work for someone without an account, but the file behind it should stay private. Handing out the storage address would skip the password and the expiry date.',
        'So the link points to the API. On every download the server checks that the link is active, hasn’t expired, allows downloads and has the right password. Only then does it create a signed S3 address, which stops working after five minutes.',
      ],
    },
    shots: [],
    learned: [],
  },
  {
    slug: 'bidbridge',
    name: 'BidBridge',
    kind: 'B2B marketplace with AI',
    status: 'Live',
    line: 'Say what materials you need, and get a clear request that sellers can bid on.',
    summary:
      'BidBridge is a marketplace for construction buying. It turns a plain spoken or typed request into a structured quote request that sellers can bid on.',
    tint: '#f6d9a4',
    cover: {
      file: 'bidbridge',
      alt: 'BidBridge home page with the line “Request quotes in plain language. Compare bids in real time.”',
      width: 1800,
      height: 1125,
    },
    phone: {
      file: 'bidbridge-phone',
      alt: 'BidBridge home page on a phone',
      width: 624,
      height: 1248,
    },
    live: 'https://bidbridge-opal.vercel.app/',
    source: 'https://github.com/PranavDDabade/bidbridge',
    stack: ['Next.js', 'TypeScript', 'Firebase', 'Google Gemini', 'Zod', 'Tailwind CSS'],
    alsoUses: ['Vercel'],
    problem: [
      'Construction buyers often ask for materials informally, in a sentence or a voice note. Sellers need the opposite: exact items, quantities, units, a place and a date.',
      'BidBridge does that translation, then lets the buyer check it before sellers see anything.',
    ],
    role: [
      'I built the app in Next.js and TypeScript: the AI request reader, the checks around it, and the separate buyer and seller screens.',
    ],
    features: [
      { title: 'Voice or text', text: 'Describe the request in your own words. Voice works in browsers that support it.' },
      { title: 'Review before posting', text: 'The extracted items, place and date appear in a form the buyer can correct.' },
      { title: 'Buyer and seller views', text: 'Buyers manage requests and pick a bid. Sellers see open requests and send offers.' },
      { title: 'Live updates', text: 'New requests and bids appear without refreshing, using Firestore.' },
    ],
    flow: ['Voice or text', 'Gemini extracts the details', 'Buyer checks them', 'Sellers bid'],
    challenge: {
      title: 'Not trusting the AI’s first answer',
      text: [
        'A language model can return a neat answer that’s wrong: a quantity nobody mentioned, or a date it guessed. In a purchase request, that costs money.',
        'Each answer has to match a fixed schema, and if it doesn’t, a second model is tried. Quantities outside sensible limits are refused. A separate pass then compares the result with the original words, and anything under 70% confidence is flagged for the buyer to review.',
      ],
    },
    shots: [
      {
        file: 'bidbridge-review',
        alt: 'BidBridge new request screen showing a 95% confidence label above editable item, quantity, location and date fields',
        caption: 'The buyer checks what the AI understood before posting',
        width: 1150,
        height: 740,
      },
      {
        file: 'bidbridge-review-phone',
        alt: 'The same review form on a phone',
        caption: 'The same step on a phone',
        width: 785,
        height: 1300,
      },
    ],
    learned: [],
  },
  {
    slug: 'heartinsights',
    name: 'HeartInsights',
    kind: 'Machine learning web app',
    status: 'Student project',
    line: 'Enter clinical readings and see an estimated heart disease risk.',
    summary:
      'HeartInsights is a student project that estimates heart disease risk from eleven clinical readings, using a scikit-learn model behind a web app.',
    tint: '#f7cbc5',
    cover: {
      file: 'heartinsights',
      alt: 'HeartInsights risk assessment page listing the supported file format, columns and results',
      width: 1800,
      height: 1125,
    },
    phone: {
      file: 'heartinsights-phone',
      alt: 'HeartInsights sign-in screen on a phone',
      width: 624,
      height: 1248,
    },
    // The deployed site sends its requests to localhost, so visitors can't sign in. Add once fixed:
    // live: 'https://heartinsights.vercel.app',
    // The repository link on the résumé returns 404. Add once it is public.
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Python', 'Flask', 'scikit-learn', 'Bootstrap'],
    problem: [
      'A trained model in a Python file is no use to someone who doesn’t write Python. HeartInsights puts one behind a form and shows the result in plain terms.',
      'It’s for learning only. It isn’t a medical device and doesn’t give medical advice.',
    ],
    role: [
      'I built the Python service around the model, the Node.js and Express backend, and the React and Bootstrap interface.',
    ],
    features: [
      { title: 'A readable result', text: 'The risk appears as a score and as low, medium or high.' },
      { title: 'What influenced it', text: 'A chart shows the five readings with the largest estimated effect.' },
      { title: 'History', text: 'Signed-in users can save results and look back at them.' },
      { title: 'Chat assistant', text: 'A chat screen powered by Google Gemini.' },
    ],
    flow: ['React form', 'Flask and scikit-learn', 'Risk score and chart', 'Saved through Express to MongoDB'],
    challenge: {
      title: 'Turning a web form into what the model expects',
      text: [
        'The form collects words such as “Atypical Angina”. The model only accepts numbers, in the same order each time. Get the order wrong and it still answers, just incorrectly.',
        'I put that step in one place in the Flask service. It maps every category to its number, converts the measurements, and always passes the eleven values in one fixed order.',
      ],
    },
    shots: [],
    learned: [],
  },
  {
    slug: 'ordrika',
    name: 'Ordrika',
    kind: 'QR ordering for cafes',
    status: 'In progress',
    line: 'Guests order from a table QR code, and the kitchen sees it straight away.',
    summary:
      'Ordrika lets cafe guests order from their own phone by scanning a code on the table, and gives the kitchen, waiters and owner their own live screens.',
    tint: '#e4d2c3',
    cover: {
      file: 'ordrika',
      alt: 'Ordrika kitchen board with live orders in columns by stage',
      width: 1600,
      height: 1000,
    },
    phone: {
      file: 'ordrika-welcome',
      alt: 'Ordrika guest welcome screen for a demo cafe called Willow & Oak, showing the table number and opening hours',
      width: 780,
      height: 1560,
    },
    live: 'https://ordrika.onrender.com/',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Socket.IO', 'Tailwind CSS'],
    problem: [
      'In a busy cafe, an order passes from guest to waiter to kitchen and back. Each handover is a chance for a wait or a mistake.',
      'Ordrika sends the order straight from the table to the kitchen, and shows everyone else the same live status.',
    ],
    role: ['Full stack development, covering the guest, kitchen, waiter and owner screens and the API behind them.'],
    features: [
      { title: 'Order without an app', text: 'Guests scan, browse the menu, order and follow progress in the browser.' },
      { title: 'Kitchen board', text: 'Orders move through four columns, and sold-out dishes can be switched off.' },
      { title: 'Waiter screen', text: 'Waiters see their own tables, calls and orders that are ready.' },
      { title: 'Owner workspace', text: 'Menu, tables, QR codes, staff, offers, reports and payment settings.' },
    ],
    flow: ['Guest scans the table code', 'Order is checked and saved', 'Kitchen prepares it', 'Waiter serves it'],
    challenge: {
      title: 'Several phones ordering at one table',
      text: [
        'Friends at one table each use their own phone, and two of them may scan at the same second. They should share one table, but nobody should see or change someone else’s order.',
        'The database itself allows only one open session per table, so two scans can’t create two. Each phone gets its own private credential inside that session. Every order is saved in the same transaction that checks the session is still open, so an order can’t land on a table that has just closed.',
      ],
    },
    shots: [
      {
        file: 'ordrika-menu',
        alt: 'Guest menu with an offer, a search box, dish categories and diet filters',
        caption: 'The menu, with search and diet filters',
        width: 780,
        height: 1560,
      },
      {
        file: 'ordrika-waiter',
        alt: 'Waiter screen listing tables, with a request for help from table 8 at the top',
        caption: 'The waiter’s tables and calls for help',
        width: 780,
        height: 1560,
      },
    ],
    learned: [],
  },
]

export const findProject = (slug: string) => projects.find((project) => project.slug === slug)
