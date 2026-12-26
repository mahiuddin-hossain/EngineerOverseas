// Engineer Overseas - Services Repository Layer with Hosting DB & Local Fallback

import { query } from '../config/db.js';

const initialServicesData = [
  {
    id: 1,
    title: 'Overseas Manpower Recruitment',
    slug: 'overseas-manpower-recruitment',
    category: 'Manpower & Recruitment',
    short_description: 'বিদেশি নিয়োগকর্তাদের চাহিদা অনুযায়ী দক্ষ, অদক্ষ ও আধা-দক্ষ কর্মী নিয়োগ এবং বিদেশে কর্মসংস্থানের সুযোগ তৈরি।',
    description: 'Engineer Overseas specializes in sourcing, vetting, and recruiting manpower tailored to employer demands across the GCC and international markets.',
    featured_image: '/assets/images/services/manpower-recruitment.jpg',
    icon_name: 'users',
    features: [
      'Overseas Manpower Recruitment',
      'Skilled Worker Recruitment',
      'Semi-Skilled Worker Recruitment',
      'Unskilled Worker Recruitment',
      'Job Placement & Employment Assistance',
      'Employer Manpower Demand Processing',
      'Candidate Selection & Interview Coordination'
    ],
    seo_title: 'Overseas Manpower Recruitment Services | Engineer Overseas',
    seo_description: 'Professional overseas manpower recruitment, skilled worker placement, and employer demand processing in GCC and international destinations.',
    display_order: 1,
    status: 'Published',
    is_featured: true,
    created_at: '2025-02-28 10:00:00',
    updated_at: '2025-02-28 10:00:00'
  },
  {
    id: 2,
    title: 'Work Permit Services',
    slug: 'work-permit-services',
    category: 'Visa & Documentation',
    short_description: 'বিদেশে চাকরির জন্য প্রয়োজনীয় Work Permit সংক্রান্ত প্রক্রিয়ায় সহায়তা।',
    description: 'Complete assistance for international employment work permit processing, documentation, and employer contract verification.',
    featured_image: '/assets/images/services/work-permit.jpg',
    icon_name: 'file-check-2',
    features: [
      'Work Permit Processing',
      'Employment Permit Assistance',
      'Work Visa Documentation',
      'Employment Contract Processing',
      'Work Permit Renewal Assistance'
    ],
    seo_title: 'Work Permit Processing & Documentation | Engineer Overseas',
    seo_description: 'End-to-end work permit assistance and employment contract verification for overseas employment.',
    display_order: 2,
    status: 'Published',
    is_featured: true,
    created_at: '2025-02-28 10:00:00',
    updated_at: '2025-02-28 10:00:00'
  },
  {
    id: 3,
    title: 'Visa Processing Services',
    slug: 'visa-processing-services',
    category: 'Visa & Documentation',
    short_description: 'বিভিন্ন দেশের ভিসা আবেদন, প্রয়োজনীয় ডকুমেন্ট প্রস্তুত এবং সংশ্লিষ্ট প্রক্রিয়ায় সহায়তা।',
    description: 'Expert guidance for employment visa, visit visa, business visa, and family visa applications.',
    featured_image: '/assets/images/services/visa-processing.jpg',
    icon_name: 'stamp',
    features: [
      'Employment Visa',
      'Work Visa',
      'Visit Visa',
      'Business Visa',
      'Family Visa',
      'Visa Application Assistance',
      'Visa Documentation & Processing'
    ],
    seo_title: 'Overseas Visa Processing Services | Engineer Overseas',
    seo_description: 'Reliable visa processing, documentation, and application assistance for Middle East and global destinations.',
    display_order: 3,
    status: 'Published',
    is_featured: true,
    created_at: '2025-02-28 10:00:00',
    updated_at: '2025-02-28 10:00:00'
  },
  {
    id: 4,
    title: 'Medical Services',
    slug: 'medical-services',
    category: 'Medical Services',
    short_description: 'বিদেশে কর্মসংস্থানের জন্য প্রয়োজনীয় মেডিকেল পরীক্ষা ও রিপোর্ট সংক্রান্ত সমন্বয়।',
    description: 'Coordination for overseas employment medical health checkups, appointment scheduling, and report verification.',
    featured_image: '/assets/images/services/medical-services.jpg',
    icon_name: 'stethoscope',
    features: [
      'Overseas Employment Medical Examination',
      'Medical Appointment Coordination',
      'Medical Report Collection',
      'Medical Status Follow-up',
      'Medical Documentation Assistance'
    ],
    seo_title: 'Overseas Medical Examination Coordination | Engineer Overseas',
    seo_description: 'Professional appointment coordination and report processing for overseas employment medical checks.',
    display_order: 4,
    status: 'Published',
    is_featured: true,
    created_at: '2025-02-28 10:00:00',
    updated_at: '2025-02-28 10:00:00'
  },
  {
    id: 5,
    title: 'Okala / Wakala Services',
    slug: 'okala-wakala-services',
    category: 'Visa & Documentation',
    short_description: 'সংশ্লিষ্ট দেশ ও নিয়োগকর্তার নিয়ম অনুযায়ী প্রয়োজনীয় authorization বা প্রতিনিধি নিয়োগ সংক্রান্ত ডকুমেন্ট প্রক্রিয়ায় সহায়তা।',
    description: 'Official Wakala processing, authorization coordination, and documentation support according to employer country regulations.',
    featured_image: '/assets/images/services/wakala-services.jpg',
    icon_name: 'file-signature',
    features: [
      'Wakala Processing',
      'Wakala Documentation',
      'Authorization Document Coordination',
      'Wakala Status Follow-up'
    ],
    seo_title: 'Wakala / Okala Documentation Services | Engineer Overseas',
    seo_description: 'Authorized Wakala processing and delegation documentation support.',
    display_order: 5,
    status: 'Published',
    is_featured: false,
    created_at: '2025-02-28 10:00:00',
    updated_at: '2025-02-28 10:00:00'
  },
  {
    id: 6,
    title: 'Kapala / Kafala Services',
    slug: 'kapala-kafala-services',
    category: 'Visa & Documentation',
    short_description: 'প্রযোজ্য ক্ষেত্রে বিদেশি নিয়োগকর্তা বা স্পনসরের সঙ্গে কর্মসংস্থান ও sponsorship documentation সংক্রান্ত সহায়তা।',
    description: 'Assistance with employment sponsorship documentation and sponsor-related coordination in accordance with destination laws.',
    featured_image: '/assets/images/services/kafala-services.jpg',
    icon_name: 'building-2',
    features: [
      'Kafala Documentation Assistance',
      'Sponsor-related Documentation',
      'Employment Sponsorship Coordination',
      'Sponsorship Status Follow-up'
    ],
    seo_title: 'Sponsorship & Kafala Documentation Assistance | Engineer Overseas',
    seo_description: 'Employment sponsorship and sponsor coordination documentation.',
    display_order: 6,
    status: 'Published',
    is_featured: false,
    created_at: '2025-02-28 10:00:00',
    updated_at: '2025-02-28 10:00:00'
  },
  {
    id: 7,
    title: 'BMET & Emigration Clearance',
    slug: 'bmet-emigration-clearance',
    category: 'BMET & Clearance',
    short_description: 'বিদেশগামী কর্মীদের প্রয়োজনীয় সরকারি নিবন্ধন, ছাড়পত্র এবং সংশ্লিষ্ট ডকুমেন্টেশনে সহায়তা।',
    description: 'Assistance for BMET registration, smart card processing, emigration clearance, and official government verification.',
    featured_image: '/assets/images/services/bmet-clearance.jpg',
    icon_name: 'shield-check',
    features: [
      'BMET Registration Assistance',
      'Emigration Clearance',
      'Smart Card / Clearance Processing Assistance',
      'Required Document Verification',
      'Government Documentation Coordination'
    ],
    seo_title: 'BMET Registration & Emigration Clearance | Engineer Overseas',
    seo_description: 'Official BMET registration and emigration clearance assistance for overseas employment.',
    display_order: 7,
    status: 'Published',
    is_featured: true,
    created_at: '2025-02-28 10:00:00',
    updated_at: '2025-02-28 10:00:00'
  },
  {
    id: 8,
    title: 'Passport Services',
    slug: 'passport-services',
    category: 'Visa & Documentation',
    short_description: 'বিদেশে কর্মসংস্থান ও ভ্রমণের প্রয়োজনীয় পাসপোর্ট ডকুমেন্টেশন সহায়তা।',
    description: 'Guidance and documentation assistance for passport applications, renewals, and status verification.',
    featured_image: '/assets/images/services/passport-services.jpg',
    icon_name: 'book-open',
    features: [
      'Passport Application Assistance',
      'Passport Documentation',
      'Passport Renewal Assistance',
      'Passport Status Follow-up'
    ],
    seo_title: 'Passport Application & Documentation Support | Engineer Overseas',
    seo_description: 'Reliable documentation assistance for passport application and renewal.',
    display_order: 8,
    status: 'Published',
    is_featured: false,
    created_at: '2025-02-28 10:00:00',
    updated_at: '2025-02-28 10:00:00'
  },
  {
    id: 9,
    title: 'Air Ticketing Services',
    slug: 'air-ticketing-services',
    category: 'Travel & Air Ticketing',
    short_description: 'বিদেশগামী কর্মী ও অন্যান্য যাত্রীদের বিমান টিকিট সংক্রান্ত সেবা।',
    description: 'International flight ticket booking, group bookings, and schedule rebooking for overseas workers and travelers.',
    featured_image: '/assets/images/services/air-ticketing.jpg',
    icon_name: 'plane',
    features: [
      'International Air Ticket Booking',
      'One-Way Air Ticket',
      'Return Air Ticket',
      'Group Air Ticket',
      'Flight Schedule Assistance',
      'Ticket Rebooking Assistance'
    ],
    seo_title: 'International Air Ticket Booking & Travel Services | Engineer Overseas',
    seo_description: 'Best rates for international air tickets, group bookings, and flight assistance for workers.',
    display_order: 9,
    status: 'Published',
    is_featured: true,
    created_at: '2025-02-28 10:00:00',
    updated_at: '2025-02-28 10:00:00'
  },
  {
    id: 10,
    title: 'Hajj & Umrah Services',
    slug: 'hajj-umrah-services',
    category: 'Hajj & Umrah',
    short_description: 'হজ ও ওমরাহ যাত্রীদের প্যাকেজ, ভ্রমণ প্রস্তুতি এবং প্রয়োজনীয় সমন্বয়।',
    description: 'Comprehensive Hajj and Umrah package management, visa assistance, flight bookings, and pilgrimage coordination.',
    featured_image: '/assets/images/services/hajj-umrah.jpg',
    icon_name: 'landmark',
    features: [
      'Hajj Packages',
      'Umrah Packages',
      'Hajj & Umrah Visa Assistance',
      'Flight Booking',
      'Accommodation Coordination',
      'Transportation Assistance',
      'Pilgrimage Travel Support'
    ],
    seo_title: 'Hajj & Umrah Packages & Travel Assistance | Engineer Overseas',
    seo_description: 'Trusted Hajj & Umrah visa processing, flights, accommodation, and pilgrimage coordination.',
    display_order: 10,
    status: 'Published',
    is_featured: true,
    created_at: '2025-02-28 10:00:00',
    updated_at: '2025-02-28 10:00:00'
  }
];

let memoryStore = [...initialServicesData];
let nextMemoryId = 11;

export const getAllServices = async (filters = {}) => {
  try {
    let sql = 'SELECT * FROM services WHERE 1=1';
    const params = [];
    let paramIndex = 1;

    if (filters.category) {
      sql += ` AND category ILIKE $${paramIndex++}`;
      params.push(`%${filters.category}%`);
    }
    if (filters.status) {
      sql += ` AND status ILIKE $${paramIndex++}`;
      params.push(`%${filters.status}%`);
    }
    if (filters.search) {
      sql += ` AND (title ILIKE $${paramIndex++} OR short_description ILIKE $${paramIndex++})`;
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    sql += ' ORDER BY display_order ASC, id ASC;';

    const result = await query(sql, params);
    return result.rows;
  } catch (err) {
    // Graceful fallback to memory store when local machine cannot access hosting Unix socket
    let result = [...memoryStore];
    if (filters.category) {
      result = result.filter(s => s.category.toLowerCase().includes(filters.category.toLowerCase()));
    }
    if (filters.status) {
      result = result.filter(s => s.status.toLowerCase().includes(filters.status.toLowerCase()));
    }
    if (filters.search) {
      const term = filters.search.toLowerCase();
      result = result.filter(s => s.title.toLowerCase().includes(term) || s.short_description.toLowerCase().includes(term));
    }
    return result;
  }
};

export const getServiceById = async (id) => {
  try {
    const result = await query('SELECT * FROM services WHERE id = $1;', [id]);
    return result.rows[0] || null;
  } catch (err) {
    const numericId = parseInt(id, 10);
    return memoryStore.find(s => s.id === numericId) || null;
  }
};

export const getServiceBySlug = async (slug) => {
  try {
    const result = await query('SELECT * FROM services WHERE slug = $1;', [slug]);
    return result.rows[0] || null;
  } catch (err) {
    return memoryStore.find(s => s.slug === slug) || null;
  }
};

export const createService = async (serviceData) => {
  let features = serviceData.features;
  if (!Array.isArray(features)) {
    features = features ? features.split('\n').map(f => f.trim()).filter(Boolean) : [];
  }

  const title = serviceData.title;
  const slug = serviceData.slug || generateSlug(title);
  const category = serviceData.category || 'Visa & Documentation';
  const short_description = serviceData.short_description || '';
  const description = serviceData.description || '';
  const featured_image = serviceData.featured_image || '/assets/images/services/default.jpg';
  const icon_name = serviceData.icon_name || 'briefcase';
  const seo_title = serviceData.seo_title || title;
  const seo_description = serviceData.seo_description || short_description;
  const display_order = parseInt(serviceData.display_order || '0', 10);
  const status = serviceData.status || 'Published';
  const is_featured = serviceData.is_featured === true || serviceData.is_featured === 'true' || serviceData.is_featured === 'on';

  try {
    const sql = `
      INSERT INTO services (
        title, slug, category, short_description, description,
        featured_image, icon_name, features, seo_title, seo_description,
        display_order, status, is_featured, created_at, updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
      RETURNING *;
    `;

    const values = [
      title, slug, category, short_description, description,
      featured_image, icon_name, JSON.stringify(features), seo_title, seo_description,
      display_order, status, is_featured
    ];

    const result = await query(sql, values);
    return result.rows[0];
  } catch (err) {
    const newService = {
      id: nextMemoryId++,
      title, slug, category, short_description, description,
      featured_image, icon_name, features, seo_title, seo_description,
      display_order, status, is_featured,
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
      updated_at: new Date().toISOString().replace('T', ' ').slice(0, 19)
    };
    memoryStore.push(newService);
    return newService;
  }
};

export const updateService = async (id, serviceData) => {
  let features = serviceData.features;
  if (!Array.isArray(features)) {
    features = features ? features.split('\n').map(f => f.trim()).filter(Boolean) : undefined;
  }

  const title = serviceData.title;
  const slug = serviceData.slug;
  const category = serviceData.category;
  const short_description = serviceData.short_description;
  const description = serviceData.description;
  const featured_image = serviceData.featured_image;
  const icon_name = serviceData.icon_name;
  const seo_title = serviceData.seo_title;
  const seo_description = serviceData.seo_description;
  const display_order = serviceData.display_order !== undefined ? parseInt(serviceData.display_order, 10) : undefined;
  const status = serviceData.status;
  const is_featured = serviceData.is_featured !== undefined
    ? (serviceData.is_featured === true || serviceData.is_featured === 'true' || serviceData.is_featured === 'on')
    : undefined;

  try {
    const existing = await getServiceById(id);
    if (!existing) return null;

    const sql = `
      UPDATE services
      SET title = COALESCE($1, title),
          slug = COALESCE($2, slug),
          category = COALESCE($3, category),
          short_description = COALESCE($4, short_description),
          description = COALESCE($5, description),
          featured_image = COALESCE($6, featured_image),
          icon_name = COALESCE($7, icon_name),
          features = COALESCE($8, features),
          seo_title = COALESCE($9, seo_title),
          seo_description = COALESCE($10, seo_description),
          display_order = COALESCE($11, display_order),
          status = COALESCE($12, status),
          is_featured = COALESCE($13, is_featured),
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $14
      RETURNING *;
    `;

    const values = [
      title, slug, category, short_description, description,
      featured_image, icon_name, features ? JSON.stringify(features) : null, seo_title, seo_description,
      display_order, status, is_featured, id
    ];

    const result = query(sql, values);
    return (await result).rows[0];
  } catch (err) {
    const numericId = parseInt(id, 10);
    const index = memoryStore.findIndex(s => s.id === numericId);
    if (index === -1) return null;
    const existing = memoryStore[index];
    const updated = {
      ...existing,
      ...(title && { title }),
      ...(slug && { slug }),
      ...(category && { category }),
      ...(short_description !== undefined && { short_description }),
      ...(description !== undefined && { description }),
      ...(featured_image && { featured_image }),
      ...(icon_name && { icon_name }),
      ...(features && { features }),
      ...(seo_title && { seo_title }),
      ...(seo_description && { seo_description }),
      ...(display_order !== undefined && { display_order }),
      ...(status && { status }),
      ...(is_featured !== undefined && { is_featured }),
      updated_at: new Date().toISOString().replace('T', ' ').slice(0, 19)
    };
    memoryStore[index] = updated;
    return updated;
  }
};

export const deleteService = async (id) => {
  try {
    const result = await query('DELETE FROM services WHERE id = $1 RETURNING id;', [id]);
    return result.rowCount > 0;
  } catch (err) {
    const numericId = parseInt(id, 10);
    const index = memoryStore.findIndex(s => s.id === numericId);
    if (index === -1) return false;
    memoryStore.splice(index, 1);
    return true;
  }
};

const generateSlug = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '-')
    .replace(/\-\-+/g, '-');
};
