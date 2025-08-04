// Email Service for MobiChef Platform
// Supports multiple email providers: SendGrid, Nodemailer, etc.

interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

interface EmailData {
  to: string | string[];
  from?: string;
  subject: string;
  html?: string;
  text?: string;
  template?: string;
  variables?: Record<string, any>;
}

interface BookingEmailData {
  clientName: string;
  chefName: string;
  date: string;
  time: string;
  guests: number;
  location: string;
  amount: number;
  bookingId: string;
  specialRequests?: string;
}

class EmailService {
  private provider: 'sendgrid' | 'nodemailer' | 'console';
  private apiKey?: string;
  private fromEmail: string;

  constructor() {
    this.provider = (process.env.EMAIL_PROVIDER as any) || 'console';
    this.apiKey = process.env.SENDGRID_API_KEY || process.env.EMAIL_API_KEY;
    this.fromEmail = process.env.FROM_EMAIL || 'noreply@mobichef.com';
  }

  // Email Templates
  private getTemplate(templateName: string, variables: Record<string, any>): EmailTemplate {
    const templates = {
      // Chef Templates
      chef_welcome: {
        subject: `Welcome to MobiChef, ${variables.chefName}! 🍳`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #040404; color: #ffffff;">
            <div style="background: #5ca736; padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: white;">Welcome to MobiChef!</h1>
            </div>
            <div style="padding: 30px; background: #2d2117;">
              <h2 style="color: #5ca736;">Hi ${variables.chefName},</h2>
              <p>Welcome to the MobiChef community! We're excited to have you join our platform of talented chefs.</p>

              <h3 style="color: #af9d87;">Next Steps:</h3>
              <ul style="color: #ffffff;">
                <li>Complete your chef profile with photos and bio</li>
                <li>Upload your best food portfolio images</li>
                <li>Set your availability and pricing</li>
                <li>Start receiving booking requests</li>
              </ul>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${variables.profileUrl}" style="background: #5ca736; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Complete Your Profile</a>
              </div>

              <p>If you have any questions, our team is here to help at support@mobichef.com</p>

              <p style="color: #af9d87;">Happy cooking!<br>The MobiChef Team</p>
            </div>
          </div>
        `,
        text: `Welcome to MobiChef, ${variables.chefName}! Complete your profile to start receiving bookings.`
      },

      chef_booking_request: {
        subject: `New Booking Request - ${variables.clientName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #040404; color: #ffffff;">
            <div style="background: #5ca736; padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: white;">New Booking Request! 🍽️</h1>
            </div>
            <div style="padding: 30px; background: #2d2117;">
              <h2 style="color: #5ca736;">Hi ${variables.chefName},</h2>
              <p>You have a new booking request from ${variables.clientName}!</p>

              <div style="background: #623926; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #af9d87; margin-top: 0;">Booking Details:</h3>
                <p><strong>Date:</strong> ${variables.date}</p>
                <p><strong>Time:</strong> ${variables.time}</p>
                <p><strong>Guests:</strong> ${variables.guests}</p>
                <p><strong>Location:</strong> ${variables.location}</p>
                <p><strong>Amount:</strong> $${variables.amount}</p>
                ${variables.specialRequests ? `<p><strong>Special Requests:</strong> ${variables.specialRequests}</p>` : ''}
              </div>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${variables.acceptUrl}" style="background: #5ca736; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; margin-right: 10px;">Accept Booking</a>
                <a href="${variables.declineUrl}" style="background: #93170b; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px;">Decline</a>
              </div>

              <p style="color: #af9d87;">Please respond within 24 hours to maintain your response rate.</p>
            </div>
          </div>
        `,
        text: `New booking request from ${variables.clientName} for ${variables.date} at ${variables.time}.`
      },

      // Client Templates
      client_welcome: {
        subject: `Welcome to MobiChef! Discover Amazing Chefs 👨‍🍳`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #040404; color: #ffffff;">
            <div style="background: #5ca736; padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: white;">Welcome to MobiChef!</h1>
            </div>
            <div style="padding: 30px; background: #2d2117;">
              <h2 style="color: #5ca736;">Hi ${variables.clientName},</h2>
              <p>Welcome to MobiChef! We're excited to help you discover talented chefs for unforgettable dining experiences.</p>

              <h3 style="color: #af9d87;">What You Can Do:</h3>
              <ul style="color: #ffffff;">
                <li>Browse verified chef profiles in your area</li>
                <li>View chef portfolios and client reviews</li>
                <li>Book personalized dining experiences</li>
                <li>Enjoy restaurant-quality meals at home</li>
              </ul>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${variables.browseUrl}" style="background: #5ca736; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Browse Chefs</a>
              </div>

              <p style="color: #af9d87;">Ready to book your first chef experience?</p>
            </div>
          </div>
        `,
        text: `Welcome to MobiChef! Browse amazing chefs and book your first dining experience.`
      },

      booking_confirmation: {
        subject: `Booking Confirmed with ${variables.chefName}! 🎉`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #040404; color: #ffffff;">
            <div style="background: #5ca736; padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: white;">Booking Confirmed! 🎉</h1>
            </div>
            <div style="padding: 30px; background: #2d2117;">
              <h2 style="color: #5ca736;">Hi ${variables.clientName},</h2>
              <p>Great news! Your booking with ${variables.chefName} has been confirmed.</p>

              <div style="background: #623926; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #af9d87; margin-top: 0;">Your Booking Details:</h3>
                <p><strong>Chef:</strong> ${variables.chefName}</p>
                <p><strong>Date:</strong> ${variables.date}</p>
                <p><strong>Time:</strong> ${variables.time}</p>
                <p><strong>Guests:</strong> ${variables.guests}</p>
                <p><strong>Location:</strong> ${variables.location}</p>
                <p><strong>Total Amount:</strong> $${variables.amount}</p>
                <p><strong>Booking ID:</strong> ${variables.bookingId}</p>
              </div>

              <h3 style="color: #af9d87;">What's Next?</h3>
              <ul style="color: #ffffff;">
                <li>Your chef will contact you 24-48 hours before the event</li>
                <li>Prepare your kitchen space for the chef's arrival</li>
                <li>Enjoy your amazing culinary experience!</li>
              </ul>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${variables.bookingUrl}" style="background: #5ca736; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px;">View Booking Details</a>
              </div>

              <p style="color: #af9d87;">We can't wait for you to enjoy this amazing experience!</p>
            </div>
          </div>
        `,
        text: `Your booking with ${variables.chefName} is confirmed for ${variables.date} at ${variables.time}.`
      },

      booking_reminder: {
        subject: `Reminder: Your Chef Experience Tomorrow with ${variables.chefName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #040404; color: #ffffff;">
            <div style="background: #5ca736; padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: white;">Your Chef Experience is Tomorrow! 🍽️</h1>
            </div>
            <div style="padding: 30px; background: #2d2117;">
              <h2 style="color: #5ca736;">Hi ${variables.clientName},</h2>
              <p>This is a friendly reminder that your chef experience with ${variables.chefName} is tomorrow!</p>

              <div style="background: #623926; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #af9d87; margin-top: 0;">Tomorrow's Details:</h3>
                <p><strong>Time:</strong> ${variables.time}</p>
                <p><strong>Guests:</strong> ${variables.guests}</p>
                <p><strong>Location:</strong> ${variables.location}</p>
              </div>

              <h3 style="color: #af9d87;">Preparation Tips:</h3>
              <ul style="color: #ffffff;">
                <li>Ensure your kitchen is clean and accessible</li>
                <li>Have basic utensils and cookware ready</li>
                <li>Clear counter space for food preparation</li>
                <li>Be available 30 minutes before the scheduled time</li>
              </ul>

              <p style="color: #af9d87;">Looking forward to your amazing culinary experience!</p>
            </div>
          </div>
        `,
        text: `Reminder: Your chef experience with ${variables.chefName} is tomorrow at ${variables.time}.`
      },

      review_request: {
        subject: `How was your experience with ${variables.chefName}?`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #040404; color: #ffffff;">
            <div style="background: #5ca736; padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: white;">Share Your Experience! ⭐</h1>
            </div>
            <div style="padding: 30px; background: #2d2117;">
              <h2 style="color: #5ca736;">Hi ${variables.clientName},</h2>
              <p>We hope you had an amazing experience with ${variables.chefName}!</p>

              <p>Your feedback helps other food lovers discover great chefs and helps our chefs improve their services.</p>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${variables.reviewUrl}" style="background: #5ca736; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Write a Review</a>
              </div>

              <p style="color: #af9d87;">Thank you for being part of the MobiChef community!</p>
            </div>
          </div>
        `,
        text: `Please share your experience with ${variables.chefName} by writing a review.`
      }
    };

    return templates[templateName as keyof typeof templates] || {
      subject: 'MobiChef Notification',
      html: '<p>Notification from MobiChef</p>',
      text: 'Notification from MobiChef'
    };
  }

  // Send email using configured provider
  async sendEmail(emailData: EmailData): Promise<boolean> {
    try {
      switch (this.provider) {
        case 'sendgrid':
          return await this.sendWithSendGrid(emailData);
        case 'nodemailer':
          return await this.sendWithNodemailer(emailData);
        case 'console':
        default:
          return this.logToConsole(emailData);
      }
    } catch (error) {
      console.error('Email sending failed:', error);
      return false;
    }
  }

  // SendGrid implementation
  private async sendWithSendGrid(emailData: EmailData): Promise<boolean> {
    try {
      const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          personalizations: [{
            to: Array.isArray(emailData.to)
              ? emailData.to.map(email => ({ email }))
              : [{ email: emailData.to }],
            subject: emailData.subject,
          }],
          from: { email: emailData.from || this.fromEmail },
          content: [
            { type: 'text/html', value: emailData.html || '' },
            { type: 'text/plain', value: emailData.text || '' }
          ]
        })
      });

      return response.ok;
    } catch (error) {
      console.error('SendGrid error:', error);
      return false;
    }
  }

  // Nodemailer implementation (for SMTP)
  private async sendWithNodemailer(emailData: EmailData): Promise<boolean> {
    // This would require server-side implementation
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(emailData)
    });

    return response.ok;
  }

  // Console logging for development
  private logToConsole(emailData: EmailData): boolean {
    console.log('📧 Email Notification:', {
      to: emailData.to,
      subject: emailData.subject,
      text: emailData.text?.substring(0, 100) + '...'
    });
    return true;
  }

  // High-level email functions
  async sendChefWelcome(chefName: string, chefEmail: string, profileUrl: string): Promise<boolean> {
    const template = this.getTemplate('chef_welcome', {
      chefName,
      profileUrl
    });

    return this.sendEmail({
      to: chefEmail,
      subject: template.subject,
      html: template.html,
      text: template.text
    });
  }

  async sendClientWelcome(clientName: string, clientEmail: string, browseUrl: string): Promise<boolean> {
    const template = this.getTemplate('client_welcome', {
      clientName,
      browseUrl
    });

    return this.sendEmail({
      to: clientEmail,
      subject: template.subject,
      html: template.html,
      text: template.text
    });
  }

  async sendBookingRequest(chefEmail: string, bookingData: BookingEmailData, acceptUrl: string, declineUrl: string): Promise<boolean> {
    const template = this.getTemplate('chef_booking_request', {
      ...bookingData,
      acceptUrl,
      declineUrl
    });

    return this.sendEmail({
      to: chefEmail,
      subject: template.subject,
      html: template.html,
      text: template.text
    });
  }

  async sendBookingConfirmation(clientEmail: string, bookingData: BookingEmailData, bookingUrl: string): Promise<boolean> {
    const template = this.getTemplate('booking_confirmation', {
      ...bookingData,
      bookingUrl
    });

    return this.sendEmail({
      to: clientEmail,
      subject: template.subject,
      html: template.html,
      text: template.text
    });
  }

  async sendBookingReminder(clientEmail: string, bookingData: BookingEmailData): Promise<boolean> {
    const template = this.getTemplate('booking_reminder', bookingData);

    return this.sendEmail({
      to: clientEmail,
      subject: template.subject,
      html: template.html,
      text: template.text
    });
  }

  async sendReviewRequest(clientEmail: string, clientName: string, chefName: string, reviewUrl: string): Promise<boolean> {
    const template = this.getTemplate('review_request', {
      clientName,
      chefName,
      reviewUrl
    });

    return this.sendEmail({
      to: clientEmail,
      subject: template.subject,
      html: template.html,
      text: template.text
    });
  }
}

// Export singleton instance
export const emailService = new EmailService();

// Export types for use in other files
export type { BookingEmailData, EmailData };
