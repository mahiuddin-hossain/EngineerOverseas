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
  getCirculars,
  getNewCircularForm,
  postCreateCircular,
  getEditCircularForm,
  postUpdateCircular,
  postDeleteCircular,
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
  getApplications,
  postUpdateApplicationStatus,
  postDeleteApplication,
  getPages,
  getMedia,
  postUploadMedia,
  postDeleteMedia,
  getUsers,
  getSettings,
  postUpdateSettings
} from '../controllers/adminController.js';
import { uploadMedia, uploadCircular, uploadService, uploadHero } from '../middleware/uploadMiddleware.js';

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
router.post('/services', uploadService.single('featured_file'), postCreateService);
router.get('/services/:id/edit', getEditServiceForm);
router.post('/services/:id/edit', uploadService.single('featured_file'), postUpdateService);
router.post('/services/:id/delete', postDeleteService);

// Destinations Management Routes
router.get('/destinations', getDestinations);
router.get('/destinations/new', getNewDestinationForm);
router.post('/destinations', postCreateDestination);
router.get('/destinations/:id/edit', getEditDestinationForm);
router.post('/destinations/:id/edit', postUpdateDestination);
router.post('/destinations/:id/delete', postDeleteDestination);

// Job Circulars & Vacancies Routes
router.get('/circulars', getCirculars);
router.get('/circulars/new', getNewCircularForm);
router.post('/circulars', uploadCircular.single('poster_file'), postCreateCircular);
router.get('/circulars/:id/edit', getEditCircularForm);
router.post('/circulars/:id/edit', uploadCircular.single('poster_file'), postUpdateCircular);
router.post('/circulars/:id/delete', postDeleteCircular);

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

// Customer Service Applications Routes
router.get('/applications', getApplications);
router.post('/applications/:id/status', postUpdateApplicationStatus);
router.post('/applications/:id/delete', postDeleteApplication);

// CMS & Content Pages
router.get('/pages', getPages);

// Media Library Routes
router.get('/media', getMedia);
router.post('/media/upload', uploadMedia.single('media_file'), postUploadMedia);
router.post('/media/delete', postDeleteMedia);

// User & Role Management Routes
router.get('/users', getUsers);

// Site Settings & Hero Media Routes
router.get('/settings', getSettings);
router.post('/settings', uploadHero.single('hero_file'), postUpdateSettings);

// Root admin redirect
router.get('/', (req, res) => {
  res.redirect('/admin/dashboard');
});

export default router;
