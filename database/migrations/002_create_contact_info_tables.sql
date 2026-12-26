-- Engineer Overseas - Contact Information Management Tables Migration

-- 1. Contact Phone Numbers
CREATE TABLE IF NOT EXISTS contact_phones (
  id SERIAL PRIMARY KEY,
  label VARCHAR(100) NOT NULL DEFAULT 'Main Office',
  display_name VARCHAR(150),
  phone_number VARCHAR(50) NOT NULL,
  is_primary BOOLEAN DEFAULT false,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Contact WhatsApp Numbers
CREATE TABLE IF NOT EXISTS contact_whatsapp (
  id SERIAL PRIMARY KEY,
  label VARCHAR(100) NOT NULL DEFAULT 'WhatsApp Support',
  display_name VARCHAR(150),
  phone_number VARCHAR(50) NOT NULL,
  is_default BOOLEAN DEFAULT false,
  predefined_message TEXT,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Contact Email Addresses
CREATE TABLE IF NOT EXISTS contact_emails (
  id SERIAL PRIMARY KEY,
  label VARCHAR(100) NOT NULL DEFAULT 'General Enquiry',
  email_address VARCHAR(255) NOT NULL,
  is_primary BOOLEAN DEFAULT false,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Contact Office Locations
CREATE TABLE IF NOT EXISTS contact_offices (
  id SERIAL PRIMARY KEY,
  office_name VARCHAR(150) NOT NULL DEFAULT 'Head Office',
  address TEXT NOT NULL,
  city VARCHAR(100) NOT NULL DEFAULT 'Dhaka',
  country VARCHAR(100) NOT NULL DEFAULT 'Bangladesh',
  postal_code VARCHAR(20),
  google_maps_url TEXT,
  is_primary BOOLEAN DEFAULT false,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Social Media Links
CREATE TABLE IF NOT EXISTS social_media_links (
  id SERIAL PRIMARY KEY,
  platform VARCHAR(50) NOT NULL,
  display_name VARCHAR(150),
  profile_url TEXT NOT NULL,
  icon_name VARCHAR(50) DEFAULT 'link',
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_phones_active ON contact_phones(is_active, display_order);
CREATE INDEX IF NOT EXISTS idx_whatsapp_active ON contact_whatsapp(is_active, display_order);
CREATE INDEX IF NOT EXISTS idx_emails_active ON contact_emails(is_active, display_order);
CREATE INDEX IF NOT EXISTS idx_offices_active ON contact_offices(is_active, display_order);
CREATE INDEX IF NOT EXISTS idx_social_active ON social_media_links(is_active, display_order);
