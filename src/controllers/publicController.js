// Engineer Overseas - Public Pages Controller

import * as serviceService from '../services/serviceService.js';
import { addEnquiry } from './adminController.js';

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

    // Add entry to Admin enquiries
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
  res.render('public/guide', {}, (err, contentHtml) => {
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
  res.render('public/visa-success', {}, (err, contentHtml) => {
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
  res.render('public/work-areas', {}, (err, contentHtml) => {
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
  res.render('public/destinations', {}, (err, contentHtml) => {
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

export const getHomePage = async (req, res) => {
  res.render('public/home', {}, (err, contentHtml) => {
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
};
