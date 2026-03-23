import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, RefreshCw, Loader2 } from 'lucide-react';
import PropTypes from 'prop-types';
import toast from 'react-hot-toast';
import LoadingButton from './LoadingButton';

// Validation rules
const VALIDATION_RULES = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 100,
    pattern: /^[a-zA-Z\s'-]+$/,
    messages: {
      required: 'Name is required',
      minLength: 'Name must be at least 2 characters',
      maxLength: 'Name must be less than 100 characters',
      pattern: 'Name can only contain letters, spaces, hyphens, and apostrophes',
    },
  },
  email: {
    required: true,
    maxLength: 254,
    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    messages: {
      required: 'Email is required',
      maxLength: 'Email is too long',
      pattern: 'Please enter a valid email address',
    },
  },
  subject: {
    required: true,
    minLength: 3,
    maxLength: 200,
    messages: {
      required: 'Subject is required',
      minLength: 'Subject must be at least 3 characters',
      maxLength: 'Subject must be less than 200 characters',
    },
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 5000,
    messages: {
      required: 'Message is required',
      minLength: 'Message must be at least 10 characters',
      maxLength: 'Message must be less than 5000 characters',
    },
  },
};

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');
  const [charCount, setCharCount] = useState(0);

  // Validate a single field
  const validateField = useCallback((name, value) => {
    const rules = VALIDATION_RULES[name];
    if (!rules) return '';

    const trimmedValue = value.trim();

    if (rules.required && !trimmedValue) {
      return rules.messages.required;
    }

    if (rules.minLength && trimmedValue.length < rules.minLength) {
      return rules.messages.minLength;
    }

    if (rules.maxLength && trimmedValue.length > rules.maxLength) {
      return rules.messages.maxLength;
    }

    if (rules.pattern && trimmedValue && !rules.pattern.test(trimmedValue)) {
      return rules.messages.pattern;
    }

    return '';
  }, []);

  // Validate entire form
  const validateForm = useCallback(() => {
    const newErrors = {};
    let isValid = true;

    Object.keys(formData).forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [formData, validateField]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Update character count for message field
    if (name === 'message') {
      setCharCount(value.length);
    }

    // Validate on change if field has been touched
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  // Handle field blur
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    if (!validateForm()) {
      // Shake animation for invalid form
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      // Submit to Netlify Function
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          timestamp: new Date().toISOString(),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTouched({});
        setCharCount(0);
        
        // Show success toast
        toast.success('Message sent successfully! I\'ll get back to you soon.');

        // Reset status after 8 seconds
        setTimeout(() => setStatus('idle'), 8000);
      } else {
        throw new Error(data.message || 'Failed to send message');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
      
      // Show error toast
      toast.error(error.message || 'Failed to send message. Please try again.');

      // Reset error status after 8 seconds
      setTimeout(() => {
        setStatus('idle');
        setErrorMessage('');
      }, 8000);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setTouched({});
    setStatus('idle');
    setErrorMessage('');
    setCharCount(0);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 p-8 rounded-2xl
                 bg-white/10 dark:bg-white/5
                 backdrop-blur-xl
                 border border-white/20 dark:border-white/10
                 shadow-glass"
      noValidate
    >
      {/* Honeypot field for spam prevention */}
      <div className="hidden" aria-hidden="true">
        <label>
          Don't fill this out if you're human:
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* Name Field */}
      <FormField
        label="Name"
        name="name"
        type="text"
        placeholder="Alex Chen"
        value={formData.name}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.name}
        touched={touched.name}
        maxLength={100}
        disabled={status === 'loading'}
        autoComplete="name"
      />

      {/* Email Field */}
      <FormField
        label="Email"
        name="email"
        type="email"
        placeholder="alex@example.com"
        value={formData.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.email}
        touched={touched.email}
        maxLength={254}
        disabled={status === 'loading'}
        autoComplete="email"
      />

      {/* Subject Field */}
      <FormField
        label="Subject"
        name="subject"
        type="text"
        placeholder="Project Inquiry"
        value={formData.subject}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.subject}
        touched={touched.subject}
        maxLength={200}
        disabled={status === 'loading'}
      />

      {/* Message Field */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label
            htmlFor="message"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Message <span className="text-red-500">*</span>
          </label>
          <span className={`text-xs ${charCount > 4500 ? 'text-yellow-500' : charCount > 5000 ? 'text-red-500' : 'text-gray-400'}`}>
            {charCount}/5000
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell me about your project or inquiry..."
          value={formData.message}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={5000}
          disabled={status === 'loading'}
          className={`input-field resize-none transition-all duration-200 ${
            errors.message && touched.message
              ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
              : touched.message && !errors.message
              ? 'border-green-500 focus:ring-green-500/50 focus:border-green-500'
              : ''
          } ${status === 'loading' ? 'opacity-60 cursor-not-allowed' : ''}`}
          aria-invalid={errors.message && touched.message ? 'true' : 'false'}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        <AnimatePresence>
          {errors.message && touched.message && (
            <motion.p
              id="message-error"
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              className="mt-1 text-sm text-red-500 flex items-center gap-1"
              role="alert"
            >
              <AlertCircle size={14} />
              {errors.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Status Messages */}
      <AnimatePresence mode="wait">
        {status === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-green-800 dark:text-green-200">
                  Message sent successfully!
                </p>
                <p className="text-sm text-green-600 dark:text-green-400">
                  Thank you for reaching out. I'll get back to you within 24-48 hours.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertCircle className="text-red-500 flex-shrink-0" size={20} />
                <div>
                  <p className="font-medium text-red-800 dark:text-red-200">
                    Failed to send message
                  </p>
                  <p className="text-sm text-red-600 dark:text-red-400">
                    {errorMessage}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="text-red-500 hover:text-red-600 p-1"
                aria-label="Dismiss error"
              >
                <RefreshCw size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit Button with glass effect */}
      <div className="flex flex-col sm:flex-row gap-3">
        <motion.button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          whileHover={{ scale: status === 'loading' || status === 'success' ? 1 : 1.02 }}
          whileTap={{ scale: status === 'loading' || status === 'success' ? 1 : 0.98 }}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-medium text-white transition-all duration-300 ${
            status === 'loading'
              ? 'bg-orange-400/80 backdrop-blur-md cursor-wait'
              : status === 'success'
              ? 'bg-green-500/80 backdrop-blur-md cursor-default'
              : 'bg-gradient-to-r from-orange-500 to-amber-500 shadow-warm-md hover:shadow-warm-lg'
          }`}
          aria-busy={status === 'loading'}
        >
          <AnimatePresence mode="wait">
            {status === 'loading' && (
              <motion.span
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Loader2 className="animate-spin" size={20} />
                Sending message...
              </motion.span>
            )}
            {status === 'success' && (
              <motion.span
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <CheckCircle size={20} />
                Sent Successfully!
              </motion.span>
            )}
            {(status === 'idle' || status === 'error') && (
              <motion.span
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Send size={20} />
                Send Message
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Reset Button - Only show when there's content */}
        {(formData.name || formData.email || formData.subject || formData.message) && status !== 'loading' && (
          <motion.button
            type="button"
            onClick={resetForm}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-4 rounded-xl font-medium
                       bg-white/20 backdrop-blur-md
                       border border-white/30
                       text-gray-700 dark:text-gray-300
                       hover:bg-white/30 transition-all duration-300"
          >
            <RefreshCw size={20} className="inline mr-2" />
            Reset
          </motion.button>
        )}
      </div>

      {/* Privacy Note */}
      <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
        By submitting this form, you agree to be contacted regarding your inquiry.
        Your information will never be shared with third parties.
      </p>
    </form>
  );
}

function FormField({ 
  label, 
  name, 
  type, 
  placeholder, 
  value, 
  onChange, 
  onBlur,
  error, 
  touched,
  maxLength,
  disabled,
  autoComplete,
}) {
  const showError = error && touched;
  const showSuccess = !error && touched && value;

  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
      >
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="relative">
        <input
          type={type}
          id={name}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          maxLength={maxLength}
          disabled={disabled}
          autoComplete={autoComplete}
          className={`input-field pr-10 transition-all duration-200 ${
            showError
              ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
              : showSuccess
              ? 'border-green-500 focus:ring-green-500/50 focus:border-green-500'
              : ''
          } ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
          aria-invalid={showError ? 'true' : 'false'}
          aria-describedby={showError ? `${name}-error` : undefined}
        />
        {/* Validation Icon */}
        <AnimatePresence>
          {showSuccess && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <CheckCircle className="text-green-500" size={18} />
            </motion.span>
          )}
          {showError && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <AlertCircle className="text-red-500" size={18} />
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {showError && (
          <motion.p
            id={`${name}-error`}
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="mt-1 text-sm text-red-500 flex items-center gap-1"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

FormField.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func,
  error: PropTypes.string,
  touched: PropTypes.bool,
  maxLength: PropTypes.number,
  disabled: PropTypes.bool,
  autoComplete: PropTypes.string,
};

export default ContactForm;

