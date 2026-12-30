// Engineer Overseas - Admin Controller Layer

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as serviceService from '../services/serviceService.js';
import * as circularService from '../services/circularService.js';
import * as applicationService from '../services/applicationService.js';
import * as contactRepo from '../repositories/contactRepository.js';
import { getSiteSettings, updateSiteSettings } from '../repositories/settingsRepository.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Sample Stats
const sampleStats = {
  totalEnquiries: 12,
  newEnquiries: 3,
  publishedServices: 10,
  activeDestinations: 9,
  adminUsers: 2
};

// Memory Enquiries Store
export const sampleEnquiries = [
  { id: 1, name: 'Tanvir Hossain', phone: '+880 1711-223344', email: 'tanvir@example.com', serviceInterest: 'Overseas Manpower Recruitment', message: 'আমি সৌদি আরবে টেকনিশিয়ান নিয়োগের প্রক্রিয়া সম্পর্কে জানতে চাই।', status: 'New', createdAt: '2025-02-28 10:30 AM' },
  { id: 2, name: 'Rahim Uddin', phone: '+880 1819-887766', email: 'rahim@example.com', serviceInterest: 'Work Permit Services', message: 'কাতার ওয়ার্ক পারমিট প্রসেসিং করতে কতদিন সময় লাগবে?', status: 'In Progress', createdAt: '2025-02-27 02:15 PM' },
  { id: 3, name: 'Kamrul Islam', phone: '+880 1912-334455', email: 'kamrul@example.com', serviceInterest: 'Visa Processing Services', message: 'সংযুক্ত আরব আমিরাত ভিসার বিষয়ে কথা বলতে চাই।', status: 'Resolved', createdAt: '2025-02-25 11:00 AM' }
];

// Memory Destinations Store (9 Regional Markets matching Public Page)
export let sampleDestinations = [
  { id: 1, code: '01 / MIDDLE EAST', title: 'মধ্যপ্রাচ্য', subtitle: 'সৌদি আরব · কাতার · সংযুক্ত আরব আমিরাত', description: 'চুক্তির মেয়াদ, বেতন, আবাসন ও কাজের শর্ত যাচাই করুন।', image: '/assets/images/services/default-service.svg', display_order: 1, status: 'Active' },
  { id: 2, code: '02 / ASIA', title: 'পূর্ব ও দক্ষিণ-পূর্ব এশিয়া', subtitle: 'মালয়েশিয়া · সিঙ্গাপুর · দক্ষিণ কোরিয়া', description: 'ভাষা, কাজের শর্ত ও ওয়ার্ক পারমিটের নিয়ম দেখুন।', image: '/assets/images/services/default-service.svg', display_order: 2, status: 'Active' },
  { id: 3, code: '03 / EUROPE', title: 'ইউরোপ', subtitle: 'জার্মানি · পোল্যান্ড · রোমানিয়া', description: 'পদের যোগ্যতা ও কাজের অনুমতির নিয়ম যাচাই করুন।', image: '/assets/images/services/default-service.svg', display_order: 3, status: 'Active' },
  { id: 4, code: '04 / SOUTH ASIA', title: 'দক্ষিণ এশিয়া', subtitle: 'ভারত · মালদ্বীপ · শ্রীলঙ্কা', description: 'পদের যোগ্যতা ও নিয়োগদাতার তথ্য যাচাই করুন।', image: '/assets/images/services/default-service.svg', display_order: 4, status: 'Active' },
  { id: 5, code: '05 / CENTRAL ASIA', title: 'মধ্য এশিয়া', subtitle: 'কাজাখস্তান · উজবেকিস্তান · কিরগিজস্তান', description: 'কাজের অনুমতি ও থাকার শর্ত জেনে নিন।', image: '/assets/images/services/default-service.svg', display_order: 5, status: 'Active' },
  { id: 6, code: '06 / NORTH AMERICA', title: 'উত্তর আমেরিকা', subtitle: 'কানাদা · যুক্তরাষ্ট্র · মেক্সিকো', description: 'কাজের অনুমতি ও পেশাগত সনদের শর্ত দেখুন।', image: '/assets/images/services/default-service.svg', display_order: 6, status: 'Active' },
  { id: 7, code: '07 / OCEANIA', title: 'ওশেনিয়া', subtitle: 'অস্ট্রেলিয়া · নিউজিল্যান্ড · ফিজি', description: 'পদের জন্য প্রয়োজনীয় দক্ষতা ও ভিসার শর্ত দেখুন।', image: '/assets/images/services/default-service.svg', display_order: 7, status: 'Active' },
  { id: 8, code: '08 / AFRICA', title: 'আফ্রিকা', subtitle: 'দক্ষিণ আফ্রিকা · কেনিয়া · মরক্কো', description: 'নিয়োগদাতার পরিচয় ও চুক্তির শর্ত যাচাই করুন।', image: '/assets/images/services/default-service.svg', display_order: 8, status: 'Active' },
  { id: 9, code: '09 / SOUTH AMERICA', title: 'দক্ষিণ আমেরিকা', subtitle: 'ব্রাজিল · চিলি · আর্জেন্টিনা', description: 'ভাষার শর্ত ও কাজের অনুমতির নিয়ম জেনে নিন।', image: '/assets/images/services/default-service.svg', display_order: 9, status: 'Active' }
];

export const addEnquiry = (data) => {
  const newId = sampleEnquiries.length + 1;
  const nowStr = new Date().toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' });
  const entry = {
    id: newId,
    name: data.full_name || 'Anonymous',
    phone: data.phone || 'N/A',
    email: data.email || 'N/A',
    serviceInterest: data.subject || 'General Enquiry',
    message: data.message || '',
    status: 'New',
    createdAt: nowStr
  };
  sampleEnquiries.unshift(entry);
  sampleStats.totalEnquiries++;
  sampleStats.newEnquiries++;
  return entry;
};

// --- Authentication Handlers ---
export const getLogin = (req, res) => {
  res.render('admin/login', { error: null });
};

export const postLogin = (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    res.cookie('admin_auth', 'authenticated_session_token', { httpOnly: true });
    return res.redirect('/admin/dashboard');
  }
  res.render('admin/login', { error: 'Invalid email or password.' });
};

export const getLogout = (req, res) => {
  res.clearCookie('admin_auth');
  res.redirect('/admin/login');
};

// --- Dashboard ---
export const getDashboard = async (req, res) => {
  const services = await serviceService.listServices();
  const stats = {
    ...sampleStats,
    totalEnquiries: sampleEnquiries.length,
    publishedServices: services.length,
    activeDestinations: sampleDestinations.length
  };

  res.render('admin/dashboard', {
    stats: stats,
    recentEnquiries: sampleEnquiries
  }, (contentErr, contentHtml) => {
    if (contentErr) {
      console.error('Dashboard content render error:', contentErr);
      return res.status(500).send('Error rendering dashboard content');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Dashboard',
      activePage: 'dashboard',
      body: contentHtml
    });
  });
};

// --- Services Management CRUD ---
export const getServices = async (req, res) => {
  const { category, search } = req.query;
  const services = await serviceService.listServices({ category, search });

  res.render('admin/services/index', {
    services: services,
    selectedCategory: category || '',
    selectedSearch: search || ''
  }, (err, contentHtml) => {
    if (err) {
      console.error('Services render error:', err);
      return res.status(500).send('Error rendering services view');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Services Catalogue',
      activePage: 'services',
      body: contentHtml
    });
  });
};

export const getNewServiceForm = (req, res) => {
  res.render('admin/services/form', {
    isEdit: false,
    service: {}
  }, (err, contentHtml) => {
    if (err) {
      console.error('Service Form render error:', err);
      return res.status(500).send('Error rendering service form');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Add New Service',
      activePage: 'services',
      body: contentHtml
    });
  });
};

export const postCreateService = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.featured_image = '/uploads/services/' + req.file.filename;
    }
    await serviceService.createNewService(data);
    res.redirect('/admin/services');
  } catch (err) {
    console.error('Create service error:', err);
    res.status(400).send(err.message || 'Error creating service');
  }
};

export const getEditServiceForm = async (req, res) => {
  const { id } = req.params;
  const service = await serviceService.getServiceDetails(id) || {
    id: parseInt(id, 10) || 1,
    title: 'Overseas Manpower Recruitment',
    slug: 'overseas-manpower-recruitment',
    category: 'Manpower & Recruitment',
    short_description: 'Sample service description',
    description: 'Detailed service description',
    icon_name: 'users',
    display_order: 1,
    status: 'Published',
    is_featured: true,
    features: ['Skilled Worker Recruitment', 'Job Placement']
  };

  res.render('admin/services/form', {
    isEdit: true,
    service: service
  }, (err, contentHtml) => {
    if (err) {
      console.error('Service Form render error:', err);
      return res.status(500).send('Error rendering service form');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Edit Service',
      activePage: 'services',
      body: contentHtml
    });
  });
};

export const postUpdateService = async (req, res) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };
    if (req.file) {
      data.featured_image = '/uploads/services/' + req.file.filename;
    }
    await serviceService.updateExistingService(id, data);
    res.redirect('/admin/services');
  } catch (err) {
    console.error('Update service error:', err);
    res.status(400).send(err.message || 'Error updating service');
  }
};

export const postDeleteService = async (req, res) => {
  try {
    const { id } = req.params;
    await serviceService.removeService(id);
    res.redirect('/admin/services');
  } catch (err) {
    console.error('Delete service error:', err);
    res.status(400).send(err.message || 'Error deleting service');
  }
};

// --- Destination Countries Management ---
export const getDestinations = (req, res) => {
  res.render('admin/destinations/index', {
    destinations: sampleDestinations
  }, (err, contentHtml) => {
    if (err) {
      console.error('Destinations render error:', err);
      return res.status(500).send('Error rendering destinations view');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Destinations & Markets',
      activePage: 'destinations',
      body: contentHtml
    });
  });
};

export const getNewDestinationForm = (req, res) => {
  res.render('admin/destinations/form', {
    isEdit: false,
    destination: {}
  }, (err, contentHtml) => {
    if (err) {
      console.error('Destination form render error:', err);
      return res.status(500).send('Error rendering destination form');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Add New Destination',
      activePage: 'destinations',
      body: contentHtml
    });
  });
};

export const postCreateDestination = (req, res) => {
  const { title, code, subtitle, description, status } = req.body;
  const newDest = {
    id: sampleDestinations.length + 1,
    code: code || '0' + (sampleDestinations.length + 1) + ' / REGION',
    title: title || 'New Destination Region',
    subtitle: subtitle || 'Countries served',
    description: description || 'Region description',
    image: '/assets/images/services/default-service.svg',
    display_order: sampleDestinations.length + 1,
    status: status || 'Active'
  };
  sampleDestinations.push(newDest);
  res.redirect('/admin/destinations');
};

export const getEditDestinationForm = (req, res) => {
  const { id } = req.params;
  const dest = sampleDestinations.find(d => d.id === parseInt(id, 10)) || sampleDestinations[0];

  res.render('admin/destinations/form', {
    isEdit: true,
    destination: dest
  }, (err, contentHtml) => {
    if (err) {
      console.error('Destination edit form render error:', err);
      return res.status(500).send('Error rendering destination edit form');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Edit Destination',
      activePage: 'destinations',
      body: contentHtml
    });
  });
};

export const postUpdateDestination = (req, res) => {
  const { id } = req.params;
  const index = sampleDestinations.findIndex(d => d.id === parseInt(id, 10));
  if (index !== -1) {
    sampleDestinations[index] = {
      ...sampleDestinations[index],
      ...req.body
    };
  }
  res.redirect('/admin/destinations');
};

export const postDeleteDestination = (req, res) => {
  const { id } = req.params;
  sampleDestinations = sampleDestinations.filter(d => d.id !== parseInt(id, 10));
  res.redirect('/admin/destinations');
};

// --- Job Circulars / Vacancies Management CRUD ---
export const getCirculars = async (req, res) => {
  const { search, status } = req.query;
  const circulars = await circularService.listCirculars({ search, status });

  res.render('admin/circulars/index', {
    circulars: circulars,
    selectedSearch: search || '',
    selectedStatus: status || ''
  }, (err, contentHtml) => {
    if (err) {
      console.error('Circulars render error:', err);
      return res.status(500).send('Error rendering circulars view');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Job Circulars & Vacancies',
      activePage: 'circulars',
      body: contentHtml
    });
  });
};

export const getNewCircularForm = (req, res) => {
  res.render('admin/circulars/form', {
    isEdit: false,
    circular: {}
  }, (err, contentHtml) => {
    if (err) {
      console.error('Circular Form render error:', err);
      return res.status(500).send('Error rendering circular form');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Add New Job Circular',
      activePage: 'circulars',
      body: contentHtml
    });
  });
};

export const postCreateCircular = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.poster_image = '/uploads/circulars/' + req.file.filename;
    }
    await circularService.createNewCircular(data);
    res.redirect('/admin/circulars');
  } catch (err) {
    console.error('Create circular error:', err);
    res.status(400).send(err.message || 'Error creating job circular');
  }
};

export const getEditCircularForm = async (req, res) => {
  const { id } = req.params;
  const circular = await circularService.getCircularDetails(id);

  res.render('admin/circulars/form', {
    isEdit: true,
    circular: circular || {}
  }, (err, contentHtml) => {
    if (err) {
      console.error('Circular Edit Form render error:', err);
      return res.status(500).send('Error rendering circular edit form');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Edit Job Circular',
      activePage: 'circulars',
      body: contentHtml
    });
  });
};

export const postUpdateCircular = async (req, res) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };
    if (req.file) {
      data.poster_image = '/uploads/circulars/' + req.file.filename;
    }
    await circularService.updateExistingCircular(id, data);
    res.redirect('/admin/circulars');
  } catch (err) {
    console.error('Update circular error:', err);
    res.status(400).send(err.message || 'Error updating circular');
  }
};

export const postDeleteCircular = async (req, res) => {
  try {
    const { id } = req.params;
    await circularService.removeCircular(id);
    res.redirect('/admin/circulars');
  } catch (err) {
    console.error('Delete circular error:', err);
    res.status(400).send(err.message || 'Error deleting circular');
  }
};

// --- Contact Information Management Module Handlers ---
export const getContactInfo = async (req, res) => {
  try {
    const [phones, whatsapp, emails, offices, socials] = await Promise.all([
      contactRepo.getAllPhones(),
      contactRepo.getAllWhatsApp(),
      contactRepo.getAllEmails(),
      contactRepo.getAllOffices(),
      contactRepo.getAllSocials()
    ]);

    res.render('admin/contact-info/index', {
      phones,
      whatsapp,
      emails,
      offices,
      socials
    }, (err, contentHtml) => {
      if (err) {
        console.error('Contact Info View render error:', err);
        return res.status(500).send('Error rendering contact information view');
      }
      res.render('layouts/admin-layout', {
        pageTitle: 'Contact Information',
        activePage: 'contact-info',
        body: contentHtml
      });
    });
  } catch (err) {
    console.error('Error in getContactInfo:', err);
    res.status(500).send('Internal Server Error');
  }
};

export const postAddPhone = async (req, res) => {
  await contactRepo.addPhone(req.body);
  res.redirect('/admin/contact-information');
};

export const postDeletePhone = async (req, res) => {
  await contactRepo.deletePhone(req.params.id);
  res.redirect('/admin/contact-information');
};

export const postAddWhatsApp = async (req, res) => {
  await contactRepo.addWhatsApp(req.body);
  res.redirect('/admin/contact-information');
};

export const postDeleteWhatsApp = async (req, res) => {
  await contactRepo.deleteWhatsApp(req.params.id);
  res.redirect('/admin/contact-information');
};

export const postAddEmail = async (req, res) => {
  await contactRepo.addEmail(req.body);
  res.redirect('/admin/contact-information');
};

export const postDeleteEmail = async (req, res) => {
  await contactRepo.deleteEmail(req.params.id);
  res.redirect('/admin/contact-information');
};

export const postAddOffice = async (req, res) => {
  await contactRepo.addOffice(req.body);
  res.redirect('/admin/contact-information');
};

export const postDeleteOffice = async (req, res) => {
  await contactRepo.deleteOffice(req.params.id);
  res.redirect('/admin/contact-information');
};

export const postAddSocial = async (req, res) => {
  await contactRepo.addSocial(req.body);
  res.redirect('/admin/contact-information');
};

export const postDeleteSocial = async (req, res) => {
  await contactRepo.deleteSocial(req.params.id);
  res.redirect('/admin/contact-information');
};

// --- Enquiries Management ---
export const getEnquiries = (req, res) => {
  const { status } = req.query;
  let list = [...sampleEnquiries];
  if (status) {
    list = list.filter(e => e.status.toLowerCase() === status.toLowerCase());
  }

  res.render('admin/enquiries/index', {
    enquiries: list,
    selectedStatus: status || ''
  }, (err, contentHtml) => {
    if (err) {
      console.error('Enquiries render error:', err);
      return res.status(500).send('Error rendering enquiries view');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Contact Enquiries',
      activePage: 'enquiries',
      body: contentHtml
    });
  });
};

// --- Customer Service Applications Management ---
export const getApplications = async (req, res) => {
  const { status, search } = req.query;
  const applications = await applicationService.listApplications({ status, search });

  res.render('admin/applications/index', {
    applications: applications,
    selectedStatus: status || '',
    selectedSearch: search || ''
  }, (err, contentHtml) => {
    if (err) {
      console.error('Applications render error:', err);
      return res.status(500).send('Error rendering applications view');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Customer Service Applications',
      activePage: 'applications',
      body: contentHtml
    });
  });
};

export const postUpdateApplicationStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  await applicationService.changeApplicationStatus(id, status);
  res.redirect('/admin/applications');
};

export const postDeleteApplication = async (req, res) => {
  const { id } = req.params;
  await applicationService.removeApplication(id);
  res.redirect('/admin/applications');
};

// --- Website Pages & CMS Management ---
export const getPages = (req, res) => {
  const pages = [
    { name: 'Home Page', slug: '/', status: 'Published', lastUpdated: '2025-02-28' },
    { name: 'About Us', slug: '/about', status: 'Published', lastUpdated: '2025-02-28' },
    { name: 'Our Services', slug: '/services', status: 'Published', lastUpdated: '2025-02-28' },
    { name: 'Destinations', slug: '/destinations', status: 'Published', lastUpdated: '2025-02-28' },
    { name: 'Work Areas', slug: '/work-areas', status: 'Published', lastUpdated: '2025-02-28' },
    { name: 'Visa Success', slug: '/visa-success', status: 'Published', lastUpdated: '2025-02-28' },
    { name: 'Preparation Guide', slug: '/guide', status: 'Published', lastUpdated: '2025-02-28' },
    { name: 'Contact Us', slug: '/contact', status: 'Published', lastUpdated: '2025-02-28' }
  ];

  res.render('admin/pages/index', {
    pages: pages
  }, (err, contentHtml) => {
    if (err) {
      console.error('Pages render error:', err);
      return res.status(500).send('Error rendering pages view');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Pages & CMS Content',
      activePage: 'pages',
      body: contentHtml
    });
  });
};

// --- Media Library ---
export const getMedia = (req, res) => {
  const mediaDir = path.join(__dirname, '../../public/uploads/media');
  let mediaItems = [];

  if (fs.existsSync(mediaDir)) {
    const files = fs.readdirSync(mediaDir);
    mediaItems = files.map((file, idx) => {
      const filePath = path.join(mediaDir, file);
      const stats = fs.statSync(filePath);
      const sizeKB = (stats.size / 1024).toFixed(1) + ' KB';
      const ext = path.extname(file).toLowerCase();
      return {
        id: idx + 1,
        name: file,
        url: '/uploads/media/' + file,
        size: sizeKB,
        type: ext.replace('.', '').toUpperCase() || 'IMAGE'
      };
    });
  }

  // Include default logo and placeholders
  if (mediaItems.length === 0) {
    mediaItems = [
      { id: 1, name: 'Engineer_Overseas_Logo.png', url: '/assets/images/logo/Engineer_Overseas_Logo.png', size: '24 KB', type: 'PNG' },
      { id: 2, name: 'default-service.svg', url: '/assets/images/services/default-service.svg', size: '1.2 KB', type: 'SVG' }
    ];
  }

  res.render('admin/media/index', {
    mediaItems: mediaItems,
    flashSuccess: req.query.uploaded ? 'Image uploaded successfully.' : null
  }, (err, contentHtml) => {
    if (err) {
      console.error('Media render error:', err);
      return res.status(500).send('Error rendering media view');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Media Library',
      activePage: 'media',
      body: contentHtml
    });
  });
};

export const postUploadMedia = (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }
  res.redirect('/admin/media?uploaded=true');
};

export const postDeleteMedia = (req, res) => {
  const { filename } = req.body;
  if (filename) {
    const targetPath = path.join(__dirname, '../../public/uploads/media', path.basename(filename));
    if (fs.existsSync(targetPath)) {
      fs.unlinkSync(targetPath);
    }
  }
  res.redirect('/admin/media');
};

// --- Users & Roles ---
export const getUsers = (req, res) => {
  const users = [
    { id: 1, name: 'Admin User', email: 'admin@engineeroverseas.com', role: 'Super Admin', status: 'Active', lastLogin: '2025-02-28 10:00 AM' },
    { id: 2, name: 'Content Manager', email: 'content@engineeroverseas.com', role: 'Content Manager', status: 'Active', lastLogin: '2025-02-27 04:30 PM' }
  ];

  res.render('admin/users/index', {
    users: users
  }, (err, contentHtml) => {
    if (err) {
      console.error('Users render error:', err);
      return res.status(500).send('Error rendering users view');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Users & Roles',
      activePage: 'users',
      body: contentHtml
    });
  });
};

// --- Site Settings & Hero Media ---
export const getSettings = async (req, res) => {
  const settings = await getSiteSettings();

  res.render('admin/settings/index', {
    settings: settings,
    flashSuccess: req.query.saved ? 'Site settings and Hero background saved successfully.' : null
  }, (err, contentHtml) => {
    if (err) {
      console.error('Settings render error:', err);
      return res.status(500).send('Error rendering settings view');
    }
    res.render('layouts/admin-layout', {
      pageTitle: 'Site Settings & Hero Media',
      activePage: 'settings',
      body: contentHtml
    });
  });
};

export const postUpdateSettings = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.hero_bg_image = '/uploads/hero/' + req.file.filename;
    }
    await updateSiteSettings(data);
    res.redirect('/admin/settings?saved=true');
  } catch (err) {
    console.error('Error updating settings:', err);
    res.status(400).send('Error saving site settings');
  }
};
