import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Download,
  FileText,
  Check,
  ChevronDown,
  ChevronUp,
  Mail,
  Globe,
  Github,
  Linkedin,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import PropTypes from 'prop-types';

// Signature configuration
const SIGNATURE_CONFIG = {
  name: 'Sai Trivedi',
  title: 'Full-Stack Developer | Computer Programming & Analysis Student',
  email: 'saitrivedi61@gmail.com',
  website: 'https://saitrivedi.dev', // Update with your actual portfolio URL
  github: 'https://github.com/si6104',
  githubUsername: 'si6104',
  linkedin: 'https://www.linkedin.com/in/saitrivedi',
  linkedinUsername: 'saitrivedi',
  location: 'Oshawa, ON, Canada',
  // phone: '+1 (xxx) xxx-xxxx', // Uncomment and add if desired
};

// Color scheme
const COLORS = {
  primary: '#ea580c', // Orange for name
  secondary: '#78716c', // Warm gray for details
  link: '#f97316', // Orange for links
  divider: '#e5e7eb', // Light gray divider
  iconBg: '#fff7ed', // Light orange background for icons
};

// Generate the HTML signature
const generateSignatureHTML = (config) => {
  const { name, title, email, website, github, githubUsername, linkedin, linkedinUsername, location } = config;
  
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Email Signature - ${name}</title>
</head>
<body>
<table cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, Helvetica, sans-serif; font-size: 14px; color: #333333; max-width: 500px;">
  <tbody>
    <!-- Name -->
    <tr>
      <td style="padding-bottom: 4px;">
        <span style="font-size: 18px; font-weight: bold; color: ${COLORS.primary};">${name}</span>
      </td>
    </tr>
    <!-- Title -->
    <tr>
      <td style="padding-bottom: 12px;">
        <span style="font-size: 13px; color: ${COLORS.secondary};">${title}</span>
      </td>
    </tr>
    <!-- Divider -->
    <tr>
      <td style="padding-bottom: 12px;">
        <table cellpadding="0" cellspacing="0" border="0" width="100%">
          <tr>
            <td style="border-bottom: 2px solid ${COLORS.primary}; width: 60px;"></td>
            <td style="border-bottom: 1px solid ${COLORS.divider};"></td>
          </tr>
        </table>
      </td>
    </tr>
    <!-- Contact Info -->
    <tr>
      <td>
        <table cellpadding="0" cellspacing="0" border="0">
          <!-- Email -->
          <tr>
            <td style="padding-bottom: 6px; vertical-align: middle;">
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width: 24px; vertical-align: middle;">
                    <span style="color: ${COLORS.link}; font-size: 14px;">✉</span>
                  </td>
                  <td style="vertical-align: middle;">
                    <a href="mailto:${email}" style="color: ${COLORS.link}; text-decoration: none; font-size: 13px;">${email}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Website -->
          <tr>
            <td style="padding-bottom: 6px; vertical-align: middle;">
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width: 24px; vertical-align: middle;">
                    <span style="color: ${COLORS.link}; font-size: 14px;">🌐</span>
                  </td>
                  <td style="vertical-align: middle;">
                    <a href="${website}" style="color: ${COLORS.link}; text-decoration: none; font-size: 13px;">${website.replace('https://', '')}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- GitHub -->
          <tr>
            <td style="padding-bottom: 6px; vertical-align: middle;">
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width: 24px; vertical-align: middle;">
                    <span style="color: ${COLORS.secondary}; font-size: 14px;">⌨</span>
                  </td>
                  <td style="vertical-align: middle;">
                    <a href="${github}" style="color: ${COLORS.link}; text-decoration: none; font-size: 13px;">github.com/${githubUsername}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- LinkedIn -->
          <tr>
            <td style="padding-bottom: 6px; vertical-align: middle;">
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width: 24px; vertical-align: middle;">
                    <span style="color: #0077b5; font-size: 14px;">in</span>
                  </td>
                  <td style="vertical-align: middle;">
                    <a href="${linkedin}" style="color: ${COLORS.link}; text-decoration: none; font-size: 13px;">linkedin.com/in/${linkedinUsername}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Location -->
          <tr>
            <td style="vertical-align: middle;">
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width: 24px; vertical-align: middle;">
                    <span style="color: ${COLORS.secondary}; font-size: 14px;">📍</span>
                  </td>
                  <td style="vertical-align: middle;">
                    <span style="color: ${COLORS.secondary}; font-size: 13px;">${location}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </tbody>
</table>
</body>
</html>`;
};

// Generate plain text version
const generatePlainText = (config) => {
  const { name, title, email, website, github, linkedin, location } = config;
  return `${name}
${title}
─────────────────────────
✉ ${email}
🌐 ${website}
⌨ ${github}
💼 ${linkedin}
📍 ${location}

Sent from my inbox`;
};

// Email client instructions
const EMAIL_INSTRUCTIONS = [
  {
    id: 'gmail',
    name: 'Gmail',
    icon: '📧',
    steps: [
      'Open Gmail and click the gear icon (⚙️) in the top right',
      'Click "See all settings"',
      'Scroll down to the "Signature" section',
      'Click "Create new" and name your signature',
      'Click the HTML button (<>) in the signature editor (you may need to paste and format)',
      'Paste your copied HTML signature',
      'Scroll down and click "Save Changes"',
      'For best results: Compose a new email, select your signature, and paste the HTML directly',
    ],
  },
  {
    id: 'outlook',
    name: 'Outlook (Desktop)',
    icon: '📨',
    steps: [
      'Go to File → Options → Mail',
      'Click "Signatures..." button',
      'Click "New" to create a new signature',
      'Name your signature (e.g., "Professional")',
      'In the signature editor, paste your HTML',
      'Select this signature as default for new messages',
      'Click "OK" to save',
    ],
  },
  {
    id: 'outlook-web',
    name: 'Outlook Web',
    icon: '🌐',
    steps: [
      'Click the gear icon (⚙️) in the top right',
      'Click "View all Outlook settings"',
      'Go to Mail → Compose and reply',
      'Under "Email signature", paste your HTML signature',
      'Check "Automatically include my signature on new messages"',
      'Click "Save"',
    ],
  },
  {
    id: 'apple-mail',
    name: 'Apple Mail',
    icon: '🍎',
    steps: [
      'Open Mail and go to Mail → Preferences (or Settings)',
      'Click the "Signatures" tab',
      'Click the "+" button to add a new signature',
      'Uncheck "Always match my default message font"',
      'Open the downloaded HTML file in Safari',
      'Select all (Cmd+A) and copy (Cmd+C)',
      'Paste into the signature field in Mail preferences',
      'Drag the signature to your email account on the left',
    ],
  },
];

function EmailSignatureGenerator() {
  const [copyState, setCopyState] = useState({ html: false, text: false });
  const [downloadState, setDownloadState] = useState(false);
  const [expandedInstruction, setExpandedInstruction] = useState(null);
  const [toast, setToast] = useState(null);
  const signatureRef = useRef(null);

  const signatureHTML = generateSignatureHTML(SIGNATURE_CONFIG);
  const signaturePlainText = generatePlainText(SIGNATURE_CONFIG);

  // Show toast notification
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Copy to clipboard with fallback
  const copyToClipboard = useCallback(async (text, type) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      
      setCopyState((prev) => ({ ...prev, [type]: true }));
      showToast(`${type === 'html' ? 'HTML' : 'Plain text'} copied to clipboard!`);
      
      setTimeout(() => {
        setCopyState((prev) => ({ ...prev, [type]: false }));
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      showToast('Failed to copy. Please try again.', 'error');
    }
  }, [showToast]);

  // Download HTML file
  const downloadHTML = useCallback(() => {
    try {
      const blob = new Blob([signatureHTML], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'email-signature-sai-trivedi.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      setDownloadState(true);
      showToast('Signature downloaded successfully!');
      
      setTimeout(() => setDownloadState(false), 2000);
    } catch (err) {
      console.error('Failed to download:', err);
      showToast('Failed to download. Please try again.', 'error');
    }
  }, [signatureHTML, showToast]);

  // Toggle instruction accordion
  const toggleInstruction = (id) => {
    setExpandedInstruction(expandedInstruction === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 ${
              toast.type === 'success'
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            {toast.type === 'success' ? <Check size={18} /> : <ExternalLink size={18} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-2">
          Email Signature Generator
        </h2>
        <p className="text-stone-600 dark:text-stone-400">
          Professional email signature ready for Gmail, Outlook, and Apple Mail
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Signature Preview */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-stone-900 dark:text-white flex items-center gap-2">
            <Mail size={20} />
            Signature Preview
          </h3>
          
          <div
            ref={signatureRef}
            className="bg-white p-6 rounded-xl shadow-lg border border-stone-200"
            style={{ maxWidth: '500px' }}
          >
            {/* Live Preview - mirrors the HTML structure */}
            <table cellPadding="0" cellSpacing="0" style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '14px', color: '#333333', maxWidth: '500px' }}>
              <tbody>
                {/* Name */}
                <tr>
                  <td style={{ paddingBottom: '4px' }}>
                    <span style={{ fontSize: '18px', fontWeight: 'bold', color: COLORS.primary }}>
                      {SIGNATURE_CONFIG.name}
                    </span>
                  </td>
                </tr>
                {/* Title */}
                <tr>
                  <td style={{ paddingBottom: '12px' }}>
                    <span style={{ fontSize: '13px', color: COLORS.secondary }}>
                      {SIGNATURE_CONFIG.title}
                    </span>
                  </td>
                </tr>
                {/* Divider */}
                <tr>
                  <td style={{ paddingBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <div style={{ width: '60px', height: '2px', backgroundColor: COLORS.primary }}></div>
                      <div style={{ flex: 1, height: '1px', backgroundColor: COLORS.divider }}></div>
                    </div>
                  </td>
                </tr>
                {/* Contact Info */}
                <tr>
                  <td>
                    <table cellPadding="0" cellSpacing="0">
                      <tbody>
                        {/* Email */}
                        <tr>
                          <td style={{ paddingBottom: '6px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ width: '20px', color: COLORS.link }}>✉</span>
                              <a href={`mailto:${SIGNATURE_CONFIG.email}`} style={{ color: COLORS.link, textDecoration: 'none', fontSize: '13px' }}>
                                {SIGNATURE_CONFIG.email}
                              </a>
                            </div>
                          </td>
                        </tr>
                        {/* Website */}
                        <tr>
                          <td style={{ paddingBottom: '6px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ width: '20px', color: COLORS.link }}>🌐</span>
                              <a href={SIGNATURE_CONFIG.website} style={{ color: COLORS.link, textDecoration: 'none', fontSize: '13px' }}>
                                {SIGNATURE_CONFIG.website.replace('https://', '')}
                              </a>
                            </div>
                          </td>
                        </tr>
                        {/* GitHub */}
                        <tr>
                          <td style={{ paddingBottom: '6px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ width: '20px', color: COLORS.secondary }}>⌨</span>
                              <a href={SIGNATURE_CONFIG.github} style={{ color: COLORS.link, textDecoration: 'none', fontSize: '13px' }}>
                                github.com/{SIGNATURE_CONFIG.githubUsername}
                              </a>
                            </div>
                          </td>
                        </tr>
                        {/* LinkedIn */}
                        <tr>
                          <td style={{ paddingBottom: '6px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ width: '20px', color: COLORS.link, fontWeight: 'bold' }}>in</span>
                              <a href={SIGNATURE_CONFIG.linkedin} style={{ color: COLORS.link, textDecoration: 'none', fontSize: '13px' }}>
                                linkedin.com/in/{SIGNATURE_CONFIG.linkedinUsername}
                              </a>
                            </div>
                          </td>
                        </tr>
                        {/* Location */}
                        <tr>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ width: '20px', color: COLORS.secondary }}>📍</span>
                              <span style={{ color: COLORS.secondary, fontSize: '13px' }}>
                                {SIGNATURE_CONFIG.location}
                              </span>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <motion.button
              onClick={() => copyToClipboard(signatureHTML, 'html')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                copyState.html
                  ? 'bg-green-500 text-white'
                  : 'bg-orange-500 hover:bg-orange-600 text-white'
              }`}
            >
              {copyState.html ? <Check size={18} /> : <Copy size={18} />}
              {copyState.html ? 'Copied!' : 'Copy HTML'}
            </motion.button>

            <motion.button
              onClick={downloadHTML}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                downloadState
                  ? 'bg-green-500 text-white'
                  : 'bg-stone-700 hover:bg-stone-800 text-white'
              }`}
            >
              {downloadState ? <Check size={18} /> : <Download size={18} />}
              {downloadState ? 'Downloaded!' : 'Download HTML'}
            </motion.button>

            <motion.button
              onClick={() => copyToClipboard(signaturePlainText, 'text')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                copyState.text
                  ? 'bg-green-500 text-white'
                  : 'border-2 border-stone-300 dark:border-stone-600 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {copyState.text ? <Check size={18} /> : <FileText size={18} />}
              {copyState.text ? 'Copied!' : 'Copy Plain Text'}
            </motion.button>
          </div>
        </div>

        {/* Instructions Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-stone-900 dark:text-white flex items-center gap-2">
            <Globe size={20} />
            Setup Instructions
          </h3>

          <div className="space-y-3">
            {EMAIL_INSTRUCTIONS.map((instruction) => (
              <div
                key={instruction.id}
                className="border border-stone-200 dark:border-stone-700 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleInstruction(instruction.id)}
                  className="w-full flex items-center justify-between p-4 bg-stone-50 dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{instruction.icon}</span>
                    <span className="font-medium text-stone-900 dark:text-white">
                      {instruction.name}
                    </span>
                  </div>
                  {expandedInstruction === instruction.id ? (
                    <ChevronUp size={20} className="text-stone-500" />
                  ) : (
                    <ChevronDown size={20} className="text-stone-500" />
                  )}
                </button>

                <AnimatePresence>
                  {expandedInstruction === instruction.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 bg-white dark:bg-stone-900">
                        <ol className="space-y-2">
                          {instruction.steps.map((step, index) => (
                            <li
                              key={index}
                              className="flex gap-3 text-sm text-stone-600 dark:text-stone-400"
                            >
                              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 flex items-center justify-center text-xs font-medium">
                                {index + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Tips */}
          <div className="mt-6 p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
            <h4 className="font-medium text-orange-900 dark:text-orange-100 mb-2">
              💡 Pro Tips
            </h4>
            <ul className="text-sm text-stone-700 dark:text-orange-200 space-y-1">
              <li>• Test your signature by sending an email to yourself first</li>
              <li>• Some email clients may require you to paste the HTML directly</li>
              <li>• For Gmail, you may need to compose a new email and paste the signature there</li>
              <li>• The signature uses inline styles for maximum compatibility</li>
            </ul>
          </div>
        </div>
      </div>

      {/* HTML Code Preview (Collapsible) */}
      <div className="mt-8">
        <details className="group">
          <summary className="cursor-pointer p-4 bg-stone-100 dark:bg-stone-800 rounded-lg flex items-center justify-between hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors">
            <span className="font-medium text-stone-900 dark:text-white">
              View Raw HTML Code
            </span>
            <ChevronDown size={20} className="text-stone-500 group-open:rotate-180 transition-transform" />
          </summary>
          <div className="mt-2 p-4 bg-stone-900 rounded-lg overflow-x-auto">
            <pre className="text-sm text-stone-300 whitespace-pre-wrap break-all">
              <code>{signatureHTML}</code>
            </pre>
          </div>
        </details>
      </div>
    </div>
  );
}

export default EmailSignatureGenerator;

