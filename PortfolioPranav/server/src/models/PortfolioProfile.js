import mongoose from 'mongoose'

const pillarSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    text: { type: String, required: true, trim: true },
  },
  { _id: false }
)

const portfolioProfileSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    shortName: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    remoteNote: { type: String, required: true, trim: true },
    availabilityStatus: { type: String, required: true, trim: true },
    availabilityLocation: { type: String, required: true, trim: true },
    heroLeadBeforeName: { type: String, default: "Hi, I'm " },
    heroLeadName: { type: String, default: 'Pranav' },
    heroLeadMiddle: { type: String, default: '. I build ' },
    heroLeadHighlight: { type: String, default: 'secure web apps' },
    heroLeadAfter: { type: String, default: ' from the interface to the cloud.' },
    heroHighlights: [{ type: String, trim: true }],
    email: { type: String, required: true, trim: true },
    github: { type: String, required: true, trim: true },
    linkedin: { type: String, required: true, trim: true },
    resumeUrl: { type: String, required: true, trim: true },
    introEyebrow: { type: String, default: '01 / Introduction' },
    introHeadline: { type: String, required: true, trim: true },
    introMutedHeadline: { type: String, required: true, trim: true },
    introBadges: [{ type: String, trim: true }],
    introPillars: [pillarSchema],
    workSummary: { type: String, required: true, trim: true },
    aboutEyebrow: { type: String, default: '03 / About' },
    aboutHeadline: { type: String, required: true, trim: true },
    aboutBio: { type: String, required: true, trim: true },
    certifications: [{ type: String, trim: true }],
    contactEyebrow: { type: String, default: '04 / Get in touch' },
    contactHeadline: { type: String, required: true, trim: true },
    contactSubtext: { type: String, required: true, trim: true },
  },
  { timestamps: true }
)

export default mongoose.model('PortfolioProfile', portfolioProfileSchema)
