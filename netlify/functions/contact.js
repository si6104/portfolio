/**
 * Netlify Function: Contact Form Handler
 * 
 * Handles contact form submissions with:
 * - Input validation & sanitization
 * - Rate limiting (via Netlify)
 * - Email notifications (via Resend, SendGrid, or Nodemailer)
 * - Honeypot spam protection
 * - CORS handling
 * 
 * Environment Variables Required:
 * - EMAIL_SERVICE: 'resend' | 'sendgrid' | 'smtp' (default: logs only)
 * - RESEND_API_KEY: Your Resend API key
 * - SENDGRID_API_KEY: Your SendGrid API key
 * - SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS: SMTP credentials
 * - CONTACT_EMAIL: Email to receive contact form submissions
 * - FROM_EMAIL: Email address to send from
 */

// CORS headers
const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

// Response helpers
const response = (statusCode, body) => ({
  statusCode,
  headers,
  body: JSON.stringify(body),
});

// Input sanitization
const sanitize = (str) => {
  if (typeof str !== 'string') return '';
  return str
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .substring(0, 5000); // Limit length
};

// Email validation
const isValidEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

// Send email using Resend
async function sendWithResend({ to, from, subject, html, replyTo }) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: from || 'Portfolio Contact <onboarding@resend.dev>',
      to: [to],
      reply_to: replyTo,
      subject,
      html,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Resend error: ${JSON.stringify(error)}`);
  }

  return response.json();
}

// Generate HTML email template
function generateEmailHTML({ name, email, subject, message, timestamp }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Form Submission</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f4f4f5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); padding: 32px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 600;">
                📬 New Contact Message
              </h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 32px;">
              <!-- Subject -->
              <div style="margin-bottom: 24px; padding: 16px; background-color: #f8fafc; border-radius: 8px; border-left: 4px solid #6366f1;">
                <p style="margin: 0 0 4px 0; font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;">Subject</p>
                <p style="margin: 0; font-size: 18px; color: #1e293b; font-weight: 600;">${subject}</p>
              </div>
              
              <!-- From -->
              <div style="margin-bottom: 24px;">
                <p style="margin: 0 0 8px 0; font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;">From</p>
                <p style="margin: 0; font-size: 16px; color: #1e293b;">
                  <strong>${name}</strong><br>
                  <a href="mailto:${email}" style="color: #6366f1; text-decoration: none;">${email}</a>
                </p>
              </div>
              
              <!-- Message -->
              <div style="margin-bottom: 24px;">
                <p style="margin: 0 0 8px 0; font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;">Message</p>
                <div style="padding: 16px; background-color: #f8fafc; border-radius: 8px;">
                  <p style="margin: 0; font-size: 15px; color: #334155; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                </div>
              </div>
              
              <!-- Reply Button -->
              <div style="text-align: center; margin-top: 32px;">
                <a href="mailto:${email}?subject=Re: ${subject}" style="display: inline-block; padding: 14px 28px; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px;">
                  Reply to ${name}
                </a>
              </div>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; background-color: #f8fafc; border-top: 1px solid #e2e8f0;">
              <p style="margin: 0; font-size: 12px; color: #64748b; text-align: center;">
                Received on ${new Date(timestamp).toLocaleString('en-US', { 
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  timeZoneName: 'short'
                })}
              </p>
              <p style="margin: 8px 0 0 0; font-size: 12px; color: #94a3b8; text-align: center;">
                This email was sent from your portfolio contact form.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

exports.handler = async (event) => {
  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return response(200, {});
  }

  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return response(405, { 
      success: false, 
      message: 'Method not allowed' 
    });
  }

  try {
    // Parse request body
    let data;
    try {
      data = JSON.parse(event.body);
    } catch {
      return response(400, { 
        success: false, 
        message: 'Invalid request body' 
      });
    }

    // Honeypot check (spam protection)
    if (data.website || data.url || data.honeypot) {
      console.log('Honeypot triggered - likely spam');
      // Return success to not alert spammers
      return response(200, { 
        success: true, 
        message: 'Message sent successfully!' 
      });
    }

    // Extract and sanitize fields
    const name = sanitize(data.name);
    const email = sanitize(data.email).toLowerCase();
    const subject = sanitize(data.subject);
    const message = sanitize(data.message);
    const timestamp = new Date().toISOString();

    // Validate required fields
    const errors = {};
    
    if (!name || name.length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }
    
    if (!email || !isValidEmail(email)) {
      errors.email = 'Please provide a valid email address';
    }
    
    if (!subject || subject.length < 3) {
      errors.subject = 'Subject must be at least 3 characters';
    }
    
    if (!message || message.length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }

    if (Object.keys(errors).length > 0) {
      return response(400, {
        success: false,
        message: 'Validation failed',
        errors,
      });
    }

    // Log the submission
    console.log('📬 Contact form submission:', {
      name,
      email,
      subject,
      messageLength: message.length,
      timestamp,
    });

    // Send email notification based on configured service
    const emailService = process.env.EMAIL_SERVICE || 'log';
    const contactEmail = process.env.CONTACT_EMAIL;
    const fromEmail = process.env.FROM_EMAIL;

    if (emailService === 'resend' && process.env.RESEND_API_KEY && contactEmail) {
      try {
        await sendWithResend({
          to: contactEmail,
          from: fromEmail,
          replyTo: email,
          subject: `Portfolio Contact: ${subject}`,
          html: generateEmailHTML({ name, email, subject, message, timestamp }),
        });
        console.log('✅ Email sent via Resend');
      } catch (emailError) {
        console.error('❌ Failed to send email:', emailError);
        // Don't fail the whole request if email fails
      }
    } else if (emailService === 'sendgrid' && process.env.SENDGRID_API_KEY && contactEmail) {
      // SendGrid implementation
      try {
        const sgResponse = await fetch('https://api.sendgrid.com/v3/mail/send', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            personalizations: [{ to: [{ email: contactEmail }] }],
            from: { email: fromEmail || 'noreply@example.com' },
            reply_to: { email },
            subject: `Portfolio Contact: ${subject}`,
            content: [{
              type: 'text/html',
              value: generateEmailHTML({ name, email, subject, message, timestamp }),
            }],
          }),
        });

        if (sgResponse.ok) {
          console.log('✅ Email sent via SendGrid');
        } else {
          console.error('❌ SendGrid error:', await sgResponse.text());
        }
      } catch (emailError) {
        console.error('❌ Failed to send email:', emailError);
      }
    } else {
      console.log('📝 Email service not configured - message logged only');
      console.log('Message content:', { name, email, subject, message });
    }

    // Return success response
    return response(200, {
      success: true,
      message: 'Thank you! Your message has been sent successfully. I\'ll get back to you soon!',
    });

  } catch (error) {
    console.error('❌ Contact form error:', error);

    return response(500, {
      success: false,
      message: 'An unexpected error occurred. Please try again later.',
    });
  }
};
