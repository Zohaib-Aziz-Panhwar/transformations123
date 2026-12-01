/* Free e-book / workbook landing pages.
   Download files live in public/assets/downloads/ and are supplied separately
   (the fillable PDFs are not built here). */
import { APPLY_PATH } from './content.js';

export const ebooks = {
  ses: {
    slug: 'ses-candidacy-workbook',
    eyebrow: 'FREE WORKBOOK',
    title: 'Are You Ready for the SES?',
    subtitle: 'Build your Senior Executive Service candidacy around one real vacancy.',
    lead: '',
    heroImage: 'assets/images/samples/ses-package-capitol.jpg',
    cover: 'assets/images/ebooks/cover-ses-workbook-v5.png',
    coverAlt: 'Are You Ready for the SES? — an executive candidacy workbook by Amy Sindicic.',
    offerTitle: 'Free SES Candidacy Workbook',
    offerText: '',
    checks: [
      'Map your evidence to the five ECQs',
      'Plan your two-page SES resume',
      'Prepare for the QRB interview',
    ],
    downloadLabel: 'Download the Free Workbook',
    downloadFile: 'assets/downloads/ses-candidacy-workbook.pdf',
    note: '2026 edition · Fillable PDF',
    helpTitle: 'Want expert feedback on your SES candidacy?',
    helpText: 'I help federal leaders assess readiness, strengthen their applications and prepare for interviews.',
    helpBtnLabel: 'Explore SES Services',
    helpLink: '/ses-package',
  },
  federal: {
    slug: 'federal-to-contractor-workbook',
    eyebrow: 'FREE WORKBOOK',
    title: 'From Federal Leadership to Government Contracting',
    subtitle: 'Your federal title is not your market value.',
    lead: 'A successful transition requires understanding how government contractors hire, identifying realistic opportunities and translating your federal experience into business value.',
    heroImage: 'assets/images/samples/government-hero-capitol.jpg',
    cover: 'assets/images/ebooks/cover-federal-contractor-workbook-v5.png',
    coverAlt: 'Federal to Contractor — Executive Transition Workbook by Amy Sindicic.',
    offerTitle: 'Your Free Executive Transition Workbook',
    offerText: 'Discover how to position your leadership experience, communicate your value and navigate the government contracting market with confidence.',
    checks: null,
    downloadLabel: 'Download Your Free Workbook',
    downloadFile: 'assets/downloads/federal-to-contractor-workbook.pdf',
    note: '',
    helpTitle: 'Need Personalized Guidance?',
    helpText: 'I help federal leaders develop targeted career strategies, strengthen their executive positioning and prepare for opportunities in government contracting.',
    helpBtnLabel: 'Schedule a Consultation',
    helpLink: APPLY_PATH,
  },
};
