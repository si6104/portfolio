/**
 * QR Code Utility Functions
 * Helper functions for QR code generation, vCard creation, and downloads
 */

// Personal information configuration
export const PERSONAL_INFO = {
  name: 'Sai Trivedi',
  firstName: 'Sai',
  lastName: 'Trivedi',
  title: 'Full-Stack Developer | Computer Programming Student',
  email: 'saitrivedi61@gmail.com',
  phone: '', // Add if desired
  location: 'Oshawa, Ontario, Canada',
  city: 'Oshawa',
  province: 'Ontario',
  country: 'Canada',
  portfolio: 'https://saitrivedi.dev', // Update with actual URL
  github: 'https://github.com/si6104',
  githubUsername: 'si6104',
  linkedin: 'https://www.linkedin.com/in/saitrivedi',
  linkedinUsername: 'saitrivedi',
  organization: 'Durham College',
  education: 'Computer Programming and Analysis',
  skills: ['React', 'Node.js', 'Python', 'Java', 'JavaScript', 'AWS', 'Cloud Computing'],
  note: 'Computer Programming & Analysis Student specializing in React, Node.js, Python, Java, and Cloud Computing',
};

// QR Code type definitions
export const QR_TYPES = [
  {
    id: 'portfolio',
    label: 'Portfolio Website',
    description: 'Scan to visit my portfolio',
    useCase: 'Perfect for resumes and presentations',
    icon: '🌐',
    getData: () => PERSONAL_INFO.portfolio,
  },
  {
    id: 'github',
    label: 'GitHub Profile',
    description: 'View my code repositories',
    useCase: 'Great for technical networking events',
    icon: '⌨️',
    getData: () => PERSONAL_INFO.github,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    description: 'Connect with me professionally',
    useCase: 'Ideal for business cards and conferences',
    icon: '💼',
    getData: () => PERSONAL_INFO.linkedin,
  },
  {
    id: 'email',
    label: 'Email Me',
    description: 'Send me an email directly',
    useCase: 'Quick contact on printed materials',
    icon: '✉️',
    getData: () => `mailto:${PERSONAL_INFO.email}`,
  },
  {
    id: 'vcard',
    label: 'Digital Business Card',
    description: 'Save all my contact info',
    useCase: 'One-scan complete contact import',
    icon: '📇',
    getData: () => generateVCard(),
  },
  {
    id: 'custom',
    label: 'Custom Link',
    description: 'Create QR for any URL',
    useCase: 'Generate QR code for any website',
    icon: '🔗',
    getData: (customUrl) => customUrl || '',
  },
];

// Size presets
export const SIZE_PRESETS = [
  { value: 200, label: 'Small (200px)', description: 'Digital use - websites, emails' },
  { value: 300, label: 'Medium (300px)', description: 'Standard business cards' },
  { value: 500, label: 'Large (500px)', description: 'Posters, presentations' },
  { value: 800, label: 'Print Quality (800px)', description: 'Professional printing' },
  { value: 'custom', label: 'Custom Size', description: 'Enter your own size' },
];

// Error correction levels
export const ERROR_LEVELS = [
  { value: 'L', label: 'Low (~7%)', description: 'Fastest to scan, less damage recovery' },
  { value: 'M', label: 'Medium (~15%)', description: 'Recommended - Good balance' },
  { value: 'Q', label: 'Quartile (~25%)', description: 'Better damage recovery' },
  { value: 'H', label: 'High (~30%)', description: 'Best for damaged surfaces, can add logo' },
];

// Color presets
export const COLOR_PRESETS = {
  foreground: [
    { value: '#000000', label: 'Black' },
    { value: '#1e3a8a', label: 'Navy' },
    { value: '#3b82f6', label: 'Blue' },
    { value: '#059669', label: 'Green' },
    { value: '#7c3aed', label: 'Purple' },
  ],
  background: [
    { value: '#ffffff', label: 'White' },
    { value: '#f3f4f6', label: 'Light Gray' },
    { value: '#fef3c7', label: 'Cream' },
    { value: '#ecfdf5', label: 'Mint' },
  ],
};

/**
 * Generate vCard 3.0 format string
 * @returns {string} vCard formatted string
 */
export function generateVCard() {
  const {
    name,
    firstName,
    lastName,
    title,
    email,
    phone,
    city,
    province,
    country,
    github,
    linkedin,
    organization,
    note,
  } = PERSONAL_INFO;

  const vCardLines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${name}`,
    `N:${lastName};${firstName};;;`,
    `TITLE:${title}`,
    `ORG:${organization}`,
    `EMAIL;TYPE=INTERNET:${email}`,
  ];

  if (phone) {
    vCardLines.push(`TEL;TYPE=CELL:${phone}`);
  }

  vCardLines.push(
    `URL:${github}`,
    `URL;TYPE=LinkedIn:${linkedin}`,
    `ADR;TYPE=HOME:;;${city};${province};;${country}`,
    `NOTE:${note}`,
    'END:VCARD'
  );

  return vCardLines.join('\n');
}

/**
 * Calculate contrast ratio between two colors
 * @param {string} color1 - Hex color
 * @param {string} color2 - Hex color
 * @returns {number} Contrast ratio
 */
export function calculateContrastRatio(color1, color2) {
  const getLuminance = (hex) => {
    const rgb = hexToRgb(hex);
    const [r, g, b] = [rgb.r, rgb.g, rgb.b].map((c) => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const l1 = getLuminance(color1);
  const l2 = getLuminance(color2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Convert hex color to RGB
 * @param {string} hex - Hex color string
 * @returns {object} RGB values
 */
export function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 };
}

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} Whether URL is valid
 */
export function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Generate filename for downloads
 * @param {string} qrType - Type of QR code
 * @param {number} size - Size in pixels
 * @param {string} extension - File extension
 * @returns {string} Formatted filename
 */
export function generateFilename(qrType, size, extension) {
  return `sai-trivedi-${qrType}-${size}px-qr.${extension}`;
}

/**
 * Download instructions for different email clients
 */
export const INSTRUCTIONS = {
  printing: {
    title: 'Printing Guidelines',
    icon: '🖨️',
    items: [
      'Use 300 DPI for professional printing',
      'CMYK color mode for offset printing',
      'Minimum QR size: 0.8" × 0.8" (2cm × 2cm)',
      'Test print and scan before bulk printing',
      'Use matte finish for better scanning',
      'Ensure high contrast (dark on light)',
    ],
  },
  placement: {
    title: 'QR Code Placement',
    icon: '📍',
    items: [
      'Back of business cards (most common)',
      'Bottom right of resumes',
      'Footer of presentations',
      'Email signatures (digital only)',
      'Portfolio printed materials',
      'Name tags at events',
    ],
  },
  scanning: {
    title: 'Scanning Tips',
    icon: '📱',
    items: [
      'Most phone cameras scan QR codes natively',
      'Hold phone 4-8 inches from QR code',
      'Ensure good lighting',
      'Keep QR code flat (not bent)',
      'Test on both iPhone and Android',
    ],
  },
  useCase: {
    title: 'What to Include',
    icon: '💡',
    items: [
      'Networking Events: LinkedIn or Portfolio QR',
      'Resumes: Portfolio and GitHub QR',
      'Business Cards: vCard QR on back',
      'Technical interviews: GitHub QR',
      'Conferences: LinkedIn QR for connections',
    ],
  },
  mistakes: {
    title: 'Common Mistakes to Avoid',
    icon: '⚠️',
    items: [
      'QR code too small (can\'t scan)',
      'Low contrast colors',
      'Printing at low resolution (pixelated)',
      'Damaged or wrinkled surface',
      'Adding logo without high error correction',
      'Not testing before printing 1000 cards!',
    ],
  },
};

/**
 * Business card layout options
 */
export const CARD_LAYOUTS = [
  {
    id: 'back-qr',
    name: 'QR on Back',
    description: 'Classic layout with QR code on card back',
  },
  {
    id: 'side-qr',
    name: 'QR on Side',
    description: 'QR code on right side of front',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean design with small QR',
  },
];
