import 'dotenv/config';
import pool from '../src/config/db.js';

const servicesToSeed = [
  {
    title: 'Overseas Manpower Recruitment',
    slug: 'overseas-manpower-recruitment',
    category: 'Manpower & Recruitment',
    short_description: 'বিদেশি নিয়োগকর্তাদের চাহিদা অনুযায়ী দক্ষ, অদক্ষ ও আধা-দক্ষ কর্মী নিয়োগ এবং বিদেশে কর্মসংস্থানের সুযোগ তৈরি।',
    description: 'Engineer Overseas specializes in sourcing, vetting, and recruiting manpower tailored to employer demands across the GCC and international markets.',
    featured_image: '/assets/images/services/manpower-recruitment.jpg',
    icon_name: 'users',
    features: JSON.stringify([
      'Overseas Manpower Recruitment',
      'Skilled Worker Recruitment',
      'Semi-Skilled Worker Recruitment',
      'Unskilled Worker Recruitment',
      'Job Placement & Employment Assistance',
      'Employer Manpower Demand Processing',
      'Candidate Selection & Interview Coordination'
    ]),
    seo_title: 'Overseas Manpower Recruitment Services | Engineer Overseas',
    seo_description: 'Professional overseas manpower recruitment, skilled worker placement, and employer demand processing in GCC and international destinations.',
    display_order: 1,
    status: 'Published',
    is_featured: true
  },
  {
    title: 'Work Permit Services',
    slug: 'work-permit-services',
    category: 'Visa & Documentation',
    short_description: 'বিদেশে চাকরির জন্য প্রয়োজনীয় Work Permit সংক্রান্ত প্রক্রিয়ায় সহায়তা।',
    description: 'Complete assistance for international employment work permit processing, documentation, and employer contract verification.',
    featured_image: '/assets/images/services/work-permit.jpg',
    icon_name: 'file-check-2',
    features: JSON.stringify([
      'Work Permit Processing',
      'Employment Permit Assistance',
      'Work Visa Documentation',
      'Employment Contract Processing',
      'Work Permit Renewal Assistance'
    ]),
    seo_title: 'Work Permit Processing & Documentation | Engineer Overseas',
    seo_description: 'End-to-end work permit assistance and employment contract verification for overseas employment.',
    display_order: 2,
    status: 'Published',
    is_featured: true
  },
  {
    title: 'Visa Processing Services',
    slug: 'visa-processing-services',
    category: 'Visa & Documentation',
    short_description: 'বিভিন্ন দেশের ভিসা আবেদন, প্রয়োজনীয় ডকুমেন্ট প্রস্তুত এবং সংশ্লিষ্ট প্রক্রিয়ায় সহায়তা।',
    description: 'Expert guidance for employment visa, visit visa, business visa, and family visa applications.',
    featured_image: '/assets/images/services/visa-processing.jpg',
    icon_name: 'stamp',
    features: JSON.stringify([
      'Employment Visa',
      'Work Visa',
      'Visit Visa',
      'Business Visa',
      'Family Visa',
      'Visa Application Assistance',
      'Visa Documentation & Processing'
    ]),
    seo_title: 'Overseas Visa Processing Services | Engineer Overseas',
    seo_description: 'Reliable visa processing, documentation, and application assistance for Middle East and global destinations.',
    display_order: 3,
    status: 'Published',
    is_featured: true
  },
  {
    title: 'Medical Services',
    slug: 'medical-services',
    category: 'Medical Services',
    short_description: 'বিদেশে কর্মসংস্থানের জন্য প্রয়োজনীয় মেডিকেল পরীক্ষা ও রিপোর্ট সংক্রান্ত সমন্বয়।',
    description: 'Coordination for overseas employment medical health checkups, appointment scheduling, and report verification.',
    featured_image: '/assets/images/services/medical-services.jpg',
    icon_name: 'stethoscope',
    features: JSON.stringify([
      'Overseas Employment Medical Examination',
      'Medical Appointment Coordination',
      'Medical Report Collection',
      'Medical Status Follow-up',
      'Medical Documentation Assistance'
    ]),
    seo_title: 'Overseas Medical Examination Coordination | Engineer Overseas',
    seo_description: 'Professional appointment coordination and report processing for overseas employment medical checks.',
    display_order: 4,
    status: 'Published',
    is_featured: true
  },
  {
    title: 'Okala / Wakala Services',
    slug: 'okala-wakala-services',
    category: 'Visa & Documentation',
    short_description: 'সংশ্লিষ্ট দেশ ও নিয়োগকর্তার নিয়ম অনুযায়ী প্রয়োজনীয় authorization বা প্রতিনিধি নিয়োগ সংক্রান্ত ডকুমেন্ট প্রক্রিয়ায় সহায়তা।',
    description: 'Official Wakala processing, authorization coordination, and documentation support according to employer country regulations.',
    featured_image: '/assets/images/services/wakala-services.jpg',
    icon_name: 'file-signature',
    features: JSON.stringify([
      'Wakala Processing',
      'Wakala Documentation',
      'Authorization Document Coordination',
      'Wakala Status Follow-up'
    ]),
    seo_title: 'Wakala / Okala Documentation Services | Engineer Overseas',
    seo_description: 'Authorized Wakala processing and delegation documentation support.',
    display_order: 5,
    status: 'Published',
    is_featured: false
  },
  {
    title: 'Kapala / Kafala Services',
    slug: 'kapala-kafala-services',
    category: 'Visa & Documentation',
    short_description: 'প্রযোজ্য ক্ষেত্রে বিদেশি নিয়োগকর্তা বা স্পনসরের সঙ্গে কর্মসংস্থান ও sponsorship documentation সংক্রান্ত সহায়তা।',
    description: 'Assistance with employment sponsorship documentation and sponsor-related coordination in accordance with destination laws.',
    featured_image: '/assets/images/services/kafala-services.jpg',
    icon_name: 'building-2',
    features: JSON.stringify([
      'Kafala Documentation Assistance',
      'Sponsor-related Documentation',
      'Employment Sponsorship Coordination',
      'Sponsorship Status Follow-up'
    ]),
    seo_title: 'Sponsorship & Kafala Documentation Assistance | Engineer Overseas',
    seo_description: 'Employment sponsorship and sponsor coordination documentation.',
    display_order: 6,
    status: 'Published',
    is_featured: false
  },
  {
    title: 'BMET & Emigration Clearance',
    slug: 'bmet-emigration-clearance',
    category: 'BMET & Clearance',
    short_description: 'বিদেশগামী কর্মীদের প্রয়োজনীয় সরকারি নিবন্ধন, ছাড়পত্র এবং সংশ্লিষ্ট ডকুমেন্টেশনে সহায়তা।',
    description: 'Assistance for BMET registration, smart card processing, emigration clearance, and official government verification.',
    featured_image: '/assets/images/services/bmet-clearance.jpg',
    icon_name: 'shield-check',
    features: JSON.stringify([
      'BMET Registration Assistance',
      'Emigration Clearance',
      'Smart Card / Clearance Processing Assistance',
      'Required Document Verification',
      'Government Documentation Coordination'
    ]),
    seo_title: 'BMET Registration & Emigration Clearance | Engineer Overseas',
    seo_description: 'Official BMET registration and emigration clearance assistance for overseas employment.',
    display_order: 7,
    status: 'Published',
    is_featured: true
  },
  {
    title: 'Passport Services',
    slug: 'passport-services',
    category: 'Visa & Documentation',
    short_description: 'বিদেশে কর্মসংস্থান ও ভ্রমণের প্রয়োজনীয় পাসপোর্ট ডকুমেন্টেশন সহায়তা।',
    description: 'Guidance and documentation assistance for passport applications, renewals, and status verification.',
    featured_image: '/assets/images/services/passport-services.jpg',
    icon_name: 'book-open',
    features: JSON.stringify([
      'Passport Application Assistance',
      'Passport Documentation',
      'Passport Renewal Assistance',
      'Passport Status Follow-up'
    ]),
    seo_title: 'Passport Application & Documentation Support | Engineer Overseas',
    seo_description: 'Reliable documentation assistance for passport application and renewal.',
    display_order: 8,
    status: 'Published',
    is_featured: false
  },
  {
    title: 'Air Ticketing Services',
    slug: 'air-ticketing-services',
    category: 'Travel & Air Ticketing',
    short_description: 'বিদেশগামী কর্মী ও অন্যান্য যাত্রীদের বিমান টিকিট সংক্রান্ত সেবা।',
    description: 'International flight ticket booking, group bookings, and schedule rebooking for overseas workers and travelers.',
    featured_image: '/assets/images/services/air-ticketing.jpg',
    icon_name: 'plane',
    features: JSON.stringify([
      'International Air Ticket Booking',
      'One-Way Air Ticket',
      'Return Air Ticket',
      'Group Air Ticket',
      'Flight Schedule Assistance',
      'Ticket Rebooking Assistance'
    ]),
    seo_title: 'International Air Ticket Booking & Travel Services | Engineer Overseas',
    seo_description: 'Best rates for international air tickets, group bookings, and flight assistance for workers.',
    display_order: 9,
    status: 'Published',
    is_featured: true
  },
  {
    title: 'Hajj & Umrah Services',
    slug: 'hajj-umrah-services',
    category: 'Hajj & Umrah',
    short_description: 'হজ ও ওমরাহ যাত্রীদের প্যাকেজ, ভ্রমণ প্রস্তুতি এবং প্রয়োজনীয় সমন্বয়।',
    description: 'Comprehensive Hajj and Umrah package management, visa assistance, flight bookings, and pilgrimage coordination.',
    featured_image: '/assets/images/services/hajj-umrah.jpg',
    icon_name: 'landmark',
    features: JSON.stringify([
      'Hajj Packages',
      'Umrah Packages',
      'Hajj & Umrah Visa Assistance',
      'Flight Booking',
      'Accommodation Coordination',
      'Transportation Assistance',
      'Pilgrimage Travel Support'
    ]),
    seo_title: 'Hajj & Umrah Packages & Travel Assistance | Engineer Overseas',
    seo_description: 'Trusted Hajj & Umrah visa processing, flights, accommodation, and pilgrimage coordination.',
    display_order: 10,
    status: 'Published',
    is_featured: true
  }
];

async function seedDatabase() {
  try {
    const client = await pool.connect();
    console.log('Connected to database for seeding...');

    for (const service of servicesToSeed) {
      const queryText = `
        INSERT INTO services (title, slug, category, short_description, description, featured_image, icon_name, features, seo_title, seo_description, display_order, status, is_featured)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
        ON CONFLICT (slug) DO UPDATE SET
          title = EXCLUDED.title,
          category = EXCLUDED.category,
          short_description = EXCLUDED.short_description,
          description = EXCLUDED.description,
          features = EXCLUDED.features,
          updated_at = CURRENT_TIMESTAMP;
      `;
      const values = [
        service.title,
        service.slug,
        service.category,
        service.short_description,
        service.description,
        service.featured_image,
        service.icon_name,
        service.features,
        service.seo_title,
        service.seo_description,
        service.display_order,
        service.status,
        service.is_featured
      ];
      await client.query(queryText, values);
      console.log(`Seeded service: ${service.title}`);
    }

    client.release();
    await pool.end();
    console.log('Database seeding completed successfully.');
  } catch (err) {
    console.error('Seeding failed:', err.message);
  }
}

seedDatabase();
