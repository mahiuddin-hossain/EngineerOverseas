// Engineer Overseas - Middleware to Inject Live Contact Information & Site Settings into EJS Views

import { getPublicContactInfo } from '../repositories/contactRepository.js';
import { getSiteSettings } from '../repositories/settingsRepository.js';

export const injectContactInfo = async (req, res, next) => {
  try {
    const [cInfo, sSettings] = await Promise.all([
      getPublicContactInfo(),
      getSiteSettings()
    ]);
    res.locals.contactInfo = cInfo;
    res.locals.siteSettings = sSettings;
  } catch (err) {
    console.error('Error fetching contact info or site settings for view locals:', err);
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
    res.locals.siteSettings = {
      hero_bg_image: '/assets/images/services/default-service.svg'
    };
  }
  next();
};
