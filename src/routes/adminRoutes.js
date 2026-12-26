import express from 'express';
import {
  getLogin,
  postLogin,
  getLogout,
  getDashboard,
  getServices,
  getNewServiceForm,
  postCreateService,
  getEditServiceForm,
  postUpdateService,
  postDeleteService,
  getDestinations,
  getNewDestinationForm,
  postCreateDestination,
  getEditDestinationForm,
  postUpdateDestination,
  postDeleteDestination,
  getContactInfo,
  postAddPhone,
  postDeletePhone,
  postAddWhatsApp,
  postDeleteWhatsApp,
  postAddEmail,
  postDeleteEmail,
  postAddOffice,
  postDeleteOffice,
  postAddSocial,
  postDeleteSocial,
  getEnquiries,
  getPages,
  getMedia,
  getUsers,
  getSettings,
  postUpdateSettings
} from '../controllers/adminController.js';

const router = express.Router();

// Admin Authentication Routes
router.get('/login', getLogin);
router.post('/login', postLogin);
router.get('/logout', getLogout);

// Admin Portal Pages
router.get('/dashboard', getDashboard);

// Services Management Routes
router.get('/services', getServices);
router.get('/services/new', getNewServiceForm);
router.post('/services', postCreateService);
router.get('/services/:id/edit', getEditServiceForm);
router.post('/services/:id/edit', postUpdateService);
router.post('/services/:id/delete', postDeleteService);

// Destinations Management Routes
router.get('/destinations', getDestinations);
router.get('/destinations/new', getNewDestinationForm);
router.post('/destinations', postCreateDestination);
router.get('/destinations/:id/edit', getEditDestinationForm);
router.post('/destinations/:id/edit', postUpdateDestination);
router.post('/destinations/:id/delete', postDeleteDestination);

// Contact Information Management Routes
router.get('/contact-information', getContactInfo);

router.post('/contact-information/phones', postAddPhone);
router.post('/contact-information/phones/:id/delete', postDeletePhone);

router.post('/contact-information/whatsapp', postAddWhatsApp);
router.post('/contact-information/whatsapp/:id/delete', postDeleteWhatsApp);

router.post('/contact-information/emails', postAddEmail);
router.post('/contact-information/emails/:id/delete', postDeleteEmail);

router.post('/contact-information/offices', postAddOffice);
router.post('/contact-information/offices/:id/delete', postDeleteOffice);

router.post('/contact-information/socials', postAddSocial);
router.post('/contact-information/socials/:id/delete', postDeleteSocial);

// Contact Enquiries Routes
router.get('/enquiries', getEnquiries);

// CMS & Content Pages
router.get('/pages', getPages);

// Media Library Routes
router.get('/media', getMedia);

// User & Role Management Routes
router.get('/users', getUsers);

// Site Settings Routes
router.get('/settings', getSettings);
router.post('/settings', postUpdateSettings);

// Root admin redirect
router.get('/', (req, res) => {
  res.redirect('/admin/dashboard');
});

export default router;
