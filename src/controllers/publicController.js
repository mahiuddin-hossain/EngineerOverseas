// Engineer Overseas - Public Pages Controller

import * as serviceService from '../services/serviceService.js';
import * as circularService from '../services/circularService.js';
import * as applicationService from '../services/applicationService.js';
import { addEnquiry, sampleDestinations } from './adminController.js';

// Central Data Providers (Single Source of Truth)
export const sampleWorkAreas = [
  { id: 1, category: 'CONSTRUCTION', title: 'নির্মাণ ও অবকাঠামো', roles: 'রাজমিস্ত্রি, স্টিল ফিক্সার ও সাইট সহকারী', image: '/assets/images/services/default-service.svg' },
  { id: 2, category: 'TECHNICAL TRADES', title: 'কারিগরি ও রক্ষণাবেক্ষণ', roles: 'ইলেকট্রিশিয়ান, ওয়েল্ডার ও মেকানিক', image: '/assets/images/services/default-service.svg' },
  { id: 3, category: 'MANUFACTURING', title: 'উৎপাদন ও কারখানা', roles: 'মেশিন অপারেটর, অ্যাসেম্বলি ও প্যাকেজিং', image: '/assets/images/services/default-service.svg' },
  { id: 4, category: 'HOSPITALITY', title: 'আতিথেয়তা ও খাদ্যসেবা', roles: 'হাউসকিপিং, রান্নাঘর ও অতিথিসেবা', image: '/assets/images/services/default-service.svg' },
  { id: 5, category: 'LOGISTICS', title: 'লজিস্টিকস ও গুদাম', roles: 'স্টোর সহকারী, প্যাকিং ও পণ্য ব্যবস্থাপনা', image: '/assets/images/services/default-service.svg' },
  { id: 6, category: 'FACILITY SERVICES', title: 'ফ্যাসিলিটি সাপোর্ট', roles: 'পরিচ্ছন্নতা, রক্ষণাবেক্ষণ ও সহায়ক সেবা', image: '/assets/images/services/default-service.svg' }
];

export const sampleVisaCases = [
  {
    id: 1,
    country: 'সৌদি আরব',
    role: 'ইলেকট্রিশিয়ান',
    badgeText: 'নমুনা কেস',
    description: 'নিয়োগপত্র ও অভিজ্ঞতার সনদ জমা দেওয়া থেকে কাজের ভিসা অনুমোদন পর্যন্ত।',
    image: '/assets/images/services/default-service.svg',
    flagSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 38" class="figma-flag-img"><rect width="56" height="38" fill="#006C35" /><path d="M12 19 L44 19 M28 10 L28 28" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" /></svg>`
  },
  {
    id: 2,
    country: 'কাতার',
    role: 'ওয়েল্ডার',
    badgeText: 'নমুনা কেস',
    description: 'দক্ষতা যাচাই ও মেডিকেল পরীক্ষার পর কাজের ভিসা পাওয়ার যাত্রা।',
    image: '/assets/images/services/default-service.svg',
    flagSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 38" class="figma-flag-img"><rect width="56" height="38" fill="#8A1538" /><path d="M0 0 L20 0 L15 6 L20 12 L15 18 L20 24 L15 30 L20 38 L0 38 Z" fill="#FFFFFF" /></svg>`
  },
  {
    id: 3,
    country: 'সংযুক্ত আরব আমিরাত',
    role: 'এসি টেকনিশিয়ান',
    badgeText: 'নমুনা কেস',
    description: 'নিয়োগদাতার নথি যাচাই থেকে কাজের ভিসা অনুমোদন পর্যন্ত।',
    image: '/assets/images/services/default-service.svg',
    flagSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 38" class="figma-flag-img"><rect width="56" height="12.6" fill="#00732F" /><rect y="12.6" width="56" height="12.6" fill="#FFFFFF" /><rect y="25.2" width="56" height="12.8" fill="#000000" /><rect width="18" height="38" fill="#FF0000" /></svg>`
  }
];

export const sampleGuides = [
  { id: 1, category: 'আবেদনের প্রস্তুতি', title: 'বিদেশে চাকরির আবেদনের জন্য কী কী লাগবে?', description: 'পাসপোর্ট, জীবনবৃত্তান্ত, অভিজ্ঞতার প্রমাণ ও প্রশিক্ষণ সনদ গুছিয়ে রাখুন। আবেদনের আগে পদের শর্তের সঙ্গে কাগজপত্র মিলিয়ে নিন।', image: '/assets/images/services/default-service.svg' },
  { id: 2, category: 'চুক্তি যাচাই', title: 'চাকরির চুক্তিতে কোন শর্তগুলো দেখবেন?', description: 'বেতন, কর্মঘণ্টা, ছুটি ও আবাসের শর্ত লিখিতভাবে দেখুন। কোনো খরচ অস্পষ্ট থাকলে টাকা দেওয়ার আগে ব্যাখ্যা চান।', image: '/assets/images/services/default-service.svg' },
  { id: 3, category: 'সাক্ষাৎকারের প্রস্তুতি', title: 'চাকরির সাক্ষাৎকারের প্রস্তুতি কীভাবে নেবেন?', description: 'পদের দায়িত্বগুলো পড়ে নিন। নিজের অভিজ্ঞতা থেকে কাজের উদাহরণ বেছে নিয়ে উত্তর দেওয়ার অনুশীলন করুন।', image: '/assets/images/services/default-service.svg' }
];

export const getServicesPage = async (req, res) => {
  try {
    const services = await serviceService.listServices({ status: 'Published' });

    res.render('public/services', {
      services: services
    }, (err, contentHtml) => {
      if (err) {
        console.error('Public Services View render error:', err);
        return res.status(500).send('Error rendering services page');
      }
      res.render('layouts/public-layout', {
        pageTitle: 'আমাদের সেবা',
        activeNav: 'services',
        body: contentHtml
      });
    });
  } catch (err) {
    console.error('Error in getServicesPage:', err);
    res.status(500).send('Internal Server Error');
  }
};

export const getContactPage = (req, res) => {
  res.render('public/contact', {}, (err, contentHtml) => {
    if (err) {
      console.error('Public Contact View render error:', err);
      return res.status(500).send('Error rendering contact page');
    }
    res.render('layouts/public-layout', {
      pageTitle: 'যোগাযোগ করুন',
      activeNav: 'contact',
      body: contentHtml
    });
  });
};

export const postContactForm = (req, res) => {
  try {
    const { full_name, phone, email, subject, message } = req.body;
    if (!full_name || !phone || !message) {
      return res.status(400).send('Please fill all required fields.');
    }

    addEnquiry({ full_name, phone, email, subject, message });

    res.render('public/contact', {
      successMessage: 'আপনার বার্তাটি সফলভাবে প্রাপ্ত হয়েছে। আমাদের টিম খুব শীঘ্রই আপনার সাথে যোগাযোগ করবে।'
    }, (err, contentHtml) => {
      if (err) {
        console.error('Contact success render error:', err);
        return res.status(500).send('Error rendering contact success page');
      }
      res.render('layouts/public-layout', {
        pageTitle: 'যোগাযোগ করুন',
        activeNav: 'contact',
        body: contentHtml
      });
    });
  } catch (err) {
    console.error('Contact form submission error:', err);
    res.status(500).send('Error processing contact form');
  }
};

export const getGuidePage = (req, res) => {
  res.render('public/guide', {
    guides: sampleGuides
  }, (err, contentHtml) => {
    if (err) {
      console.error('Public Guide View render error:', err);
      return res.status(500).send('Error rendering guide page');
    }
    res.render('layouts/public-layout', {
      pageTitle: 'প্রস্তুতির গাইড',
      activeNav: 'guide',
      body: contentHtml
    });
  });
};

export const getVisaSuccessPage = (req, res) => {
  res.render('public/visa-success', {
    visaCases: sampleVisaCases
  }, (err, contentHtml) => {
    if (err) {
      console.error('Public Visa Success View render error:', err);
      return res.status(500).send('Error rendering visa success page');
    }
    res.render('layouts/public-layout', {
      pageTitle: 'আমাদের ভিসা সাফল্য',
      activeNav: 'visa-success',
      body: contentHtml
    });
  });
};

export const getWorkAreasPage = (req, res) => {
  res.render('public/work-areas', {
    workAreas: sampleWorkAreas
  }, (err, contentHtml) => {
    if (err) {
      console.error('Public Work Areas View render error:', err);
      return res.status(500).send('Error rendering work areas page');
    }
    res.render('layouts/public-layout', {
      pageTitle: 'বিদেশে কাজের ক্ষেত্র',
      activeNav: 'work-areas',
      body: contentHtml
    });
  });
};

export const getDestinationsPage = (req, res) => {
  res.render('public/destinations', {
    destinations: sampleDestinations
  }, (err, contentHtml) => {
    if (err) {
      console.error('Public Destinations View render error:', err);
      return res.status(500).send('Error rendering destinations page');
    }
    res.render('layouts/public-layout', {
      pageTitle: 'গন্তব্য দেশ ও কর্মবাজার',
      activeNav: 'destinations',
      body: contentHtml
    });
  });
};

export const getAboutPage = (req, res) => {
  res.render('public/about', {}, (err, contentHtml) => {
    if (err) {
      console.error('Public About View render error:', err);
      return res.status(500).send('Error rendering about page');
    }
    res.render('layouts/public-layout', {
      pageTitle: 'আমাদের সম্পর্কে',
      activeNav: 'about',
      body: contentHtml
    });
  });
};

export const getApplyPage = (req, res) => {
  const selectedService = req.query.service || '';
  res.render('public/apply', {
    selectedService: selectedService,
    successMessage: null
  }, (err, contentHtml) => {
    if (err) {
      console.error('Public Apply View render error:', err);
      return res.status(500).send('Error rendering application page');
    }
    res.render('layouts/public-layout', {
      pageTitle: 'সেবার জন্য আবেদন করুন',
      activeNav: 'apply',
      body: contentHtml
    });
  });
};

export const postApplyForm = async (req, res) => {
  try {
    const { full_name, phone, email, whatsapp, district, service_requested, passport_number, notes } = req.body;

    if (!full_name || !phone || !service_requested) {
      return res.status(400).send('Please fill all required fields.');
    }

    let passport_copy_url = null;
    if (req.file) {
      passport_copy_url = '/uploads/passports/' + req.file.filename;
    }

    await applicationService.submitNewApplication({
      full_name,
      phone,
      email,
      whatsapp,
      district,
      service_requested,
      passport_number,
      passport_copy_url,
      notes
    });

    res.render('public/apply', {
      selectedService: '',
      successMessage: 'আপনার আবেদনটি সফলভাবে জমা হয়েছে। আমাদের প্রতিনিধি খুব শীঘ্রই আপনার সাথে যোগাযোগ করবেন।'
    }, (err, contentHtml) => {
      if (err) {
        console.error('Apply success render error:', err);
        return res.status(500).send('Error rendering application success page');
      }
      res.render('layouts/public-layout', {
        pageTitle: 'সেবার জন্য আবেদন করুন',
        activeNav: 'apply',
        body: contentHtml
      });
    });
  } catch (err) {
    console.error('Application submission error:', err);
    res.status(500).send('Error processing application');
  }
};

export const getHomePage = async (req, res) => {
  try {
    const [services, circulars] = await Promise.all([
      serviceService.listServices({ status: 'Published' }),
      circularService.listCirculars({ status: 'Published' })
    ]);

    res.render('public/home', {
      services: services,
      circulars: circulars,
      destinations: sampleDestinations,
      workAreas: sampleWorkAreas,
      visaCases: sampleVisaCases,
      guides: sampleGuides
    }, (err, contentHtml) => {
      if (err) {
        console.error('Public Home View render error:', err);
        return res.status(500).send('Error rendering home page');
      }
      res.render('layouts/public-layout', {
        pageTitle: 'হোম',
        activeNav: 'home',
        pageStyles: ['/css/home.css'],
        body: contentHtml
      });
    });
  } catch (err) {
    console.error('Error in getHomePage:', err);
    res.status(500).send('Internal Server Error');
  }
};
