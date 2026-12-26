// Engineer Overseas - Middleware to Inject Live Contact Information into EJS Views

import { getPublicContactInfo } from '../repositories/contactRepository.js';

export const injectContactInfo = async (req, res, next) => {
  try {
    res.locals.contactInfo = await getPublicContactInfo();
  } catch (err) {
    console.error('Error fetching contact info for view locals:', err);
    res.locals.contactInfo = {
      phones: [{ id: 1, phone_number: '+880 1516-763320' }],
      whatsapp: [{ id: 1, phone_number: '+880 1516-763320', wa_link: 'https://wa.me/8801516763320' }],
      emails: [{ id: 1, email_address: 'info@engineeroverseas.com' }],
      offices: [{ id: 1, address: 'Dhaka, Bangladesh', city: 'Dhaka', country: 'Bangladesh' }],
      socials: [],
      primaryPhone: { phone_number: '+880 1516-763320' },
      primaryEmail: { email_address: 'info@engineeroverseas.com' },
      primaryOffice: { address: 'Dhaka, Bangladesh', city: 'Dhaka', country: 'Bangladesh' }
    };
  }
  next();
};
