// Engineer Overseas - Contact Information Repository Layer

import { query } from '../config/db.js';

// Verified Initial Seed Data
const initialPhones = [
  { id: 1, label: 'Hotline 1', display_name: 'Hotline Number 1', phone_number: '01410 414402', is_primary: false, display_order: 1, is_active: true },
  { id: 2, label: 'Hotline 2', display_name: 'Hotline Number 2', phone_number: '01749 842483', is_primary: false, display_order: 2, is_active: true },
  { id: 3, label: 'Official Mobile', display_name: 'Official Contact', phone_number: '+880 1516-763320', is_primary: true, display_order: 3, is_active: true }
];

const initialWhatsApp = [
  { id: 1, label: 'WhatsApp Helpline', display_name: 'Official WhatsApp', phone_number: '+880 1516-763320', is_default: true, predefined_message: 'Hello Engineer Overseas, I would like to inquire about overseas job opportunities.', display_order: 1, is_active: true }
];

const initialEmails = [
  { id: 1, label: 'Official Email', email_address: 'info@engineeroverseas.com', is_primary: true, display_order: 1, is_active: true },
  { id: 2, label: 'Recruitment Desk', email_address: 'recruitment@engineeroverseas.com', is_primary: false, display_order: 2, is_active: true }
];

const initialOffices = [
  { id: 1, office_name: 'Head Office', address: 'Engineer Overseas Tower, Level 4, Main Road', city: 'Dhaka', country: 'Bangladesh', postal_code: '1207', google_maps_url: 'https://maps.google.com/?q=Dhaka+Bangladesh', is_primary: true, display_order: 1, is_active: true }
];

const initialSocialLinks = [
  { id: 1, platform: 'Facebook', display_name: 'Engineer Overseas Official Page', profile_url: 'https://facebook.com/engineeroverseas', icon_name: 'facebook', display_order: 1, is_active: true },
  { id: 2, platform: 'LinkedIn', display_name: 'Engineer Overseas LinkedIn', profile_url: 'https://linkedin.com/company/engineeroverseas', icon_name: 'linkedin', display_order: 2, is_active: true },
  { id: 3, platform: 'YouTube', display_name: 'Engineer Overseas Channel', profile_url: 'https://youtube.com/@engineeroverseas', icon_name: 'youtube', display_order: 3, is_active: true }
];

// Memory Stores
let phoneStore = [...initialPhones];
let whatsappStore = [...initialWhatsApp];
let emailStore = [...initialEmails];
let officeStore = [...initialOffices];
let socialStore = [...initialSocialLinks];

let nextPhoneId = 4;
let nextWhatsAppId = 2;
let nextEmailId = 3;
let nextOfficeId = 2;
let nextSocialId = 4;

// Helper: Normalize WhatsApp number for wa.me link
export const formatWhatsAppLink = (phoneNumber, predefinedMessage = '') => {
  if (!phoneNumber) return '#';
  const cleanNumber = phoneNumber.replace(/[^\d]/g, '');
  let link = `https://wa.me/${cleanNumber}`;
  if (predefinedMessage) {
    link += `?text=${encodeURIComponent(predefinedMessage)}`;
  }
  return link;
};

// --- PHONES ---
export const getAllPhones = async (onlyActive = false) => {
  try {
    const sql = onlyActive
      ? 'SELECT * FROM contact_phones WHERE is_active = true ORDER BY display_order ASC, id ASC;'
      : 'SELECT * FROM contact_phones ORDER BY display_order ASC, id ASC;';
    const res = await query(sql);
    return res.rows;
  } catch (err) {
    let list = [...phoneStore];
    if (onlyActive) list = list.filter(p => p.is_active);
    return list.sort((a, b) => a.display_order - b.display_order);
  }
};

export const addPhone = async (data) => {
  const { label, display_name, phone_number, is_primary, display_order, is_active } = data;
  try {
    if (is_primary) {
      await query('UPDATE contact_phones SET is_primary = false;');
    }
    const sql = `
      INSERT INTO contact_phones (label, display_name, phone_number, is_primary, display_order, is_active)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *;
    `;
    const res = await query(sql, [
      label || 'Main Office',
      display_name || '',
      phone_number,
      is_primary === true || is_primary === 'true' || is_primary === 'on',
      parseInt(display_order || '0', 10),
      is_active !== false && is_active !== 'false'
    ]);
    return res.rows[0];
  } catch (err) {
    if (is_primary) phoneStore.forEach(p => p.is_primary = false);
    const entry = {
      id: nextPhoneId++,
      label: label || 'Main Office',
      display_name: display_name || '',
      phone_number: phone_number,
      is_primary: is_primary === true || is_primary === 'true' || is_primary === 'on',
      display_order: parseInt(display_order || '0', 10),
      is_active: is_active !== false && is_active !== 'false'
    };
    phoneStore.push(entry);
    return entry;
  }
};

export const deletePhone = async (id) => {
  try {
    const res = await query('DELETE FROM contact_phones WHERE id = $1 RETURNING id;', [id]);
    return res.rowCount > 0;
  } catch (err) {
    const numId = parseInt(id, 10);
    const idx = phoneStore.findIndex(p => p.id === numId);
    if (idx === -1) return false;
    phoneStore.splice(idx, 1);
    return true;
  }
};

// --- WHATSAPP ---
export const getAllWhatsApp = async (onlyActive = false) => {
  try {
    const sql = onlyActive
      ? 'SELECT * FROM contact_whatsapp WHERE is_active = true ORDER BY display_order ASC, id ASC;'
      : 'SELECT * FROM contact_whatsapp ORDER BY display_order ASC, id ASC;';
    const res = await query(sql);
    return res.rows.map(w => ({ ...w, wa_link: formatWhatsAppLink(w.phone_number, w.predefined_message) }));
  } catch (err) {
    let list = [...whatsappStore];
    if (onlyActive) list = list.filter(w => w.is_active);
    return list
      .map(w => ({ ...w, wa_link: formatWhatsAppLink(w.phone_number, w.predefined_message) }))
      .sort((a, b) => a.display_order - b.display_order);
  }
};

export const addWhatsApp = async (data) => {
  const { label, display_name, phone_number, is_default, predefined_message, display_order, is_active } = data;
  try {
    if (is_default) {
      await query('UPDATE contact_whatsapp SET is_default = false;');
    }
    const sql = `
      INSERT INTO contact_whatsapp (label, display_name, phone_number, is_default, predefined_message, display_order, is_active)
      VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *;
    `;
    const res = await query(sql, [
      label || 'WhatsApp Support',
      display_name || '',
      phone_number,
      is_default === true || is_default === 'true' || is_default === 'on',
      predefined_message || '',
      parseInt(display_order || '0', 10),
      is_active !== false && is_active !== 'false'
    ]);
    return res.rows[0];
  } catch (err) {
    if (is_default) whatsappStore.forEach(w => w.is_default = false);
    const entry = {
      id: nextWhatsAppId++,
      label: label || 'WhatsApp Support',
      display_name: display_name || '',
      phone_number: phone_number,
      is_default: is_default === true || is_default === 'true' || is_default === 'on',
      predefined_message: predefined_message || '',
      display_order: parseInt(display_order || '0', 10),
      is_active: is_active !== false && is_active !== 'false'
    };
    whatsappStore.push(entry);
    return entry;
  }
};

export const deleteWhatsApp = async (id) => {
  try {
    const res = await query('DELETE FROM contact_whatsapp WHERE id = $1 RETURNING id;', [id]);
    return res.rowCount > 0;
  } catch (err) {
    const numId = parseInt(id, 10);
    const idx = whatsappStore.findIndex(w => w.id === numId);
    if (idx === -1) return false;
    whatsappStore.splice(idx, 1);
    return true;
  }
};

// --- EMAILS ---
export const getAllEmails = async (onlyActive = false) => {
  try {
    const sql = onlyActive
      ? 'SELECT * FROM contact_emails WHERE is_active = true ORDER BY display_order ASC, id ASC;'
      : 'SELECT * FROM contact_emails ORDER BY display_order ASC, id ASC;';
    const res = await query(sql);
    return res.rows;
  } catch (err) {
    let list = [...emailStore];
    if (onlyActive) list = list.filter(e => e.is_active);
    return list.sort((a, b) => a.display_order - b.display_order);
  }
};

export const addEmail = async (data) => {
  const { label, email_address, is_primary, display_order, is_active } = data;
  try {
    if (is_primary) {
      await query('UPDATE contact_emails SET is_primary = false;');
    }
    const sql = `
      INSERT INTO contact_emails (label, email_address, is_primary, display_order, is_active)
      VALUES ($1, $2, $3, $4, $5) RETURNING *;
    `;
    const res = await query(sql, [
      label || 'General Enquiry',
      email_address,
      is_primary === true || is_primary === 'true' || is_primary === 'on',
      parseInt(display_order || '0', 10),
      is_active !== false && is_active !== 'false'
    ]);
    return res.rows[0];
  } catch (err) {
    if (is_primary) emailStore.forEach(e => e.is_primary = false);
    const entry = {
      id: nextEmailId++,
      label: label || 'General Enquiry',
      email_address: email_address,
      is_primary: is_primary === true || is_primary === 'true' || is_primary === 'on',
      display_order: parseInt(display_order || '0', 10),
      is_active: is_active !== false && is_active !== 'false'
    };
    emailStore.push(entry);
    return entry;
  }
};

export const deleteEmail = async (id) => {
  try {
    const res = await query('DELETE FROM contact_emails WHERE id = $1 RETURNING id;', [id]);
    return res.rowCount > 0;
  } catch (err) {
    const numId = parseInt(id, 10);
    const idx = emailStore.findIndex(e => e.id === numId);
    if (idx === -1) return false;
    emailStore.splice(idx, 1);
    return true;
  }
};

// --- OFFICES ---
export const getAllOffices = async (onlyActive = false) => {
  try {
    const sql = onlyActive
      ? 'SELECT * FROM contact_offices WHERE is_active = true ORDER BY display_order ASC, id ASC;'
      : 'SELECT * FROM contact_offices ORDER BY display_order ASC, id ASC;';
    const res = await query(sql);
    return res.rows;
  } catch (err) {
    let list = [...officeStore];
    if (onlyActive) list = list.filter(o => o.is_active);
    return list.sort((a, b) => a.display_order - b.display_order);
  }
};

export const addOffice = async (data) => {
  const { office_name, address, city, country, postal_code, google_maps_url, is_primary, display_order, is_active } = data;
  try {
    if (is_primary) {
      await query('UPDATE contact_offices SET is_primary = false;');
    }
    const sql = `
      INSERT INTO contact_offices (office_name, address, city, country, postal_code, google_maps_url, is_primary, display_order, is_active)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *;
    `;
    const res = await query(sql, [
      office_name || 'Head Office',
      address,
      city || 'Dhaka',
      country || 'Bangladesh',
      postal_code || '',
      google_maps_url || '',
      is_primary === true || is_primary === 'true' || is_primary === 'on',
      parseInt(display_order || '0', 10),
      is_active !== false && is_active !== 'false'
    ]);
    return res.rows[0];
  } catch (err) {
    if (is_primary) officeStore.forEach(o => o.is_primary = false);
    const entry = {
      id: nextOfficeId++,
      office_name: office_name || 'Head Office',
      address: address,
      city: city || 'Dhaka',
      country: country || 'Bangladesh',
      postal_code: postal_code || '',
      google_maps_url: google_maps_url || '',
      is_primary: is_primary === true || is_primary === 'true' || is_primary === 'on',
      display_order: parseInt(display_order || '0', 10),
      is_active: is_active !== false && is_active !== 'false'
    };
    officeStore.push(entry);
    return entry;
  }
};

export const deleteOffice = async (id) => {
  try {
    const res = await query('DELETE FROM contact_offices WHERE id = $1 RETURNING id;', [id]);
    return res.rowCount > 0;
  } catch (err) {
    const numId = parseInt(id, 10);
    const idx = officeStore.findIndex(o => o.id === numId);
    if (idx === -1) return false;
    officeStore.splice(idx, 1);
    return true;
  }
};

// --- SOCIAL MEDIA LINKS ---
export const getAllSocials = async (onlyActive = false) => {
  try {
    const sql = onlyActive
      ? 'SELECT * FROM social_media_links WHERE is_active = true ORDER BY display_order ASC, id ASC;'
      : 'SELECT * FROM social_media_links ORDER BY display_order ASC, id ASC;';
    const res = await query(sql);
    return res.rows;
  } catch (err) {
    let list = [...socialStore];
    if (onlyActive) list = list.filter(s => s.is_active);
    return list.sort((a, b) => a.display_order - b.display_order);
  }
};

export const addSocial = async (data) => {
  const { platform, display_name, profile_url, icon_name, display_order, is_active } = data;
  try {
    const sql = `
      INSERT INTO social_media_links (platform, display_name, profile_url, icon_name, display_order, is_active)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *;
    `;
    const res = await query(sql, [
      platform || 'Custom Link',
      display_name || '',
      profile_url,
      icon_name || 'link',
      parseInt(display_order || '0', 10),
      is_active !== false && is_active !== 'false'
    ]);
    return res.rows[0];
  } catch (err) {
    const entry = {
      id: nextSocialId++,
      platform: platform || 'Custom Link',
      display_name: display_name || '',
      profile_url: profile_url,
      icon_name: icon_name || 'link',
      display_order: parseInt(display_order || '0', 10),
      is_active: is_active !== false && is_active !== 'false'
    };
    socialStore.push(entry);
    return entry;
  }
};

export const deleteSocial = async (id) => {
  try {
    const res = await query('DELETE FROM social_media_links WHERE id = $1 RETURNING id;', [id]);
    return res.rowCount > 0;
  } catch (err) {
    const numId = parseInt(id, 10);
    const idx = socialStore.findIndex(s => s.id === numId);
    if (idx === -1) return false;
    socialStore.splice(idx, 1);
    return true;
  }
};

// Global Service Helper for Public Footer Sync
export const getPublicContactInfo = async () => {
  const [phones, whatsapp, emails, offices, socials] = await Promise.all([
    getAllPhones(true),
    getAllWhatsApp(true),
    getAllEmails(true),
    getAllOffices(true),
    getAllSocials(true)
  ]);

  const primaryPhone = phones.find(p => p.is_primary) || phones[0] || { phone_number: '+880 1516-763320' };
  const primaryEmail = emails.find(e => e.is_primary) || emails[0] || { email_address: 'info@engineeroverseas.com' };
  const primaryOffice = offices.find(o => o.is_primary) || offices[0] || { address: 'Dhaka, Bangladesh', city: 'Dhaka', country: 'Bangladesh' };

  return {
    phones,
    whatsapp,
    emails,
    offices,
    socials,
    primaryPhone,
    primaryEmail,
    primaryOffice
  };
};
