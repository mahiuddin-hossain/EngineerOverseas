import express from 'express';
import { getServicesPage, getContactPage, postContactForm, getGuidePage, getVisaSuccessPage, getWorkAreasPage, getDestinationsPage, getAboutPage, getHomePage, getApplyPage, postApplyForm } from '../controllers/publicController.js';
import { uploadApplication } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getHomePage);
router.get('/services', getServicesPage);
router.get('/contact', getContactPage);
router.post('/contact', postContactForm);
router.get('/apply', getApplyPage);
router.post('/apply', uploadApplication.single('passport_copy'), postApplyForm);
router.get('/guide', getGuidePage);
router.get('/visa-success', getVisaSuccessPage);
router.get('/work-areas', getWorkAreasPage);
router.get('/destinations', getDestinationsPage);
router.get('/about', getAboutPage);

export default router;
