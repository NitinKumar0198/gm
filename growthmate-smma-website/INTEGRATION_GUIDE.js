// =====================================================
// GROWTHMATE - FORM INTEGRATION GUIDE
// Connect your form to email, CRM, or other services
// =====================================================

/*
 * Choose one of the following methods to handle form submissions:
 * 1. Formspree (Easiest - no backend needed)
 * 2. Zapier (Most versatile - automate anything)
 * 3. Netlify Forms (Best for Netlify hosting)
 * 4. Custom Backend API
 * 5. Email via Backend Service
 */

// ===================== METHOD 1: FORMSPREE =====================
/*
Formspree is the easiest option. No backend coding needed!

SETUP STEPS:
1. Go to https://formspree.io/
2. Sign up for free
3. Create a new form
4. Copy your form ID (looks like: abc123xyz)
5. Add to your HTML form:

<form id="bookingForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    <!-- form fields -->
</form>

6. Update handleFormSubmit in script.js:

function handleFormSubmit(event) {
    // Formspree handles submission automatically
    // Just add success feedback
    setTimeout(() => {
        showSuccessMessage();
        document.getElementById('bookingForm').reset();
        closeBookingModal();
    }, 1000);
}

FEATURES:
- ✓ Free tier available (50 submissions/month)
- ✓ Email notifications
- ✓ No backend required
- ✓ Spam filtering included
*/

// ===================== METHOD 2: ZAPIER =====================
/*
Zapier connects your form to 1000+ apps (Slack, Email, CRM, etc.)

SETUP STEPS:
1. Go to https://zapier.com
2. Sign up for free
3. Create a "Zap"
4. Choose Trigger: "Webhooks by Zapier" → "Catch Raw Hook"
5. Copy the webhook URL
6. Choose Action: Gmail, Slack, CRM, etc.
7. Update script.js:

async function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        businessType: document.getElementById('businessType').value,
        currentAutomation: document.getElementById('currentAutomation').value,
        message: document.getElementById('message').value,
        preferredTime: document.getElementById('preferredTime').value,
        timestamp: new Date().toISOString()
    };
    
    try {
        const response = await fetch('YOUR_ZAPIER_WEBHOOK_URL', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            showSuccessMessage();
            document.getElementById('bookingForm').reset();
            setTimeout(() => closeBookingModal(), 2000);
        } else {
            showErrorMessage('Submission failed. Please try again.');
        }
    } catch (error) {
        console.error('Error:', error);
        showErrorMessage('Network error. Please check your connection.');
    }
}

FEATURES:
- ✓ Connect to 1000+ apps
- ✓ Automate workflows
- ✓ Free tier available (100 tasks/month)
- ✓ Email, SMS, CRM, Slack integration
*/

// ===================== METHOD 3: NETLIFY FORMS =====================
/*
If hosting on Netlify, use their built-in forms feature.

SETUP STEPS:
1. Add netlify attribute to form:

<form id="bookingForm" name="booking" method="POST" netlify>
    <!-- form fields -->
</form>

2. Update script.js handleFormSubmit:

function handleFormSubmit(event) {
    // event.preventDefault(); // Remove this line for Netlify
    // Let Netlify handle the submission
    showSuccessMessage();
    setTimeout(() => {
        closeBookingModal();
    }, 2000);
}

3. Deploy to Netlify
4. Go to Site Settings → Forms to see submissions

FEATURES:
- ✓ Free tier (100 submissions/month)
- ✓ Built-in email notifications
- ✓ No external services needed
- ✓ Works automatically with Netlify
*/

// ===================== METHOD 4: CUSTOM API =====================
/*
Connect to your own backend server.

BACKEND ENDPOINT STRUCTURE:
POST /api/bookings
Headers: { "Content-Type": "application/json" }
Body: {
    fullName: string,
    email: string,
    phone: string,
    businessType: string,
    currentAutomation: string,
    message: string,
    preferredTime: string
}

Response: { success: true, message: "Booking saved" }

UPDATE script.js:

async function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        businessType: document.getElementById('businessType').value,
        currentAutomation: document.getElementById('currentAutomation').value,
        message: document.getElementById('message').value,
        preferredTime: document.getElementById('preferredTime').value
    };
    
    try {
        const response = await fetch('https://your-api.com/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showSuccessMessage();
            document.getElementById('bookingForm').reset();
            setTimeout(() => closeBookingModal(), 2000);
        } else {
            showErrorMessage(data.message || 'Submission failed');
        }
    } catch (error) {
        console.error('Error:', error);
        showErrorMessage('Network error. Please try again.');
    }
}

EXAMPLE BACKEND (Node.js + Express):

const express = require('express');
const nodemailer = require('nodemailer');
const app = express();

app.use(express.json());

app.post('/api/bookings', async (req, res) => {
    try {
        const { fullName, email, phone, businessType, message } = req.body;
        
        // Save to database
        // await Booking.create({ fullName, email, phone, businessType, message });
        
        // Send email notification
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });
        
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Booking Confirmation - Growthmate',
            text: `Hello ${fullName},\n\nYour booking request has been received. We'll contact you soon at ${phone}.\n\nBest regards,\nGrowthmate Team`
        });
        
        res.json({ success: true, message: 'Booking saved successfully' });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));
*/

// ===================== METHOD 5: EMAIL INTEGRATION =====================
/*
Send form data directly to your email.

OPTION A: SendGrid
1. Go to https://sendgrid.com
2. Get API key
3. Update script.js:

async function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        businessType: document.getElementById('businessType').value,
        message: document.getElementById('message').value,
    };
    
    const emailContent = `
        New Booking Request:
        
        Name: ${formData.fullName}
        Email: ${formData.email}
        Phone: ${formData.phone}
        Business Type: ${formData.businessType}
        Message: ${formData.message}
    `;
    
    try {
        const response = await fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                to: 'your-email@growthmate.io',
                subject: 'New Booking Request from Growthmate',
                text: emailContent,
                ...formData
            })
        });
        
        if (response.ok) {
            showSuccessMessage();
            document.getElementById('bookingForm').reset();
        }
    } catch (error) {
        showErrorMessage('Failed to send email');
    }
}

OPTION B: Brevo (formerly Sendinblue)
Similar setup - get API key from https://brevo.com

OPTION C: Mailgun
Get API key from https://mailgun.com
*/

// ===================== GOOGLE SHEETS INTEGRATION =====================
/*
Store submissions in Google Sheets (great for tracking).

SETUP:
1. Create Google Sheet
2. Use Apps Script to create a webhook
3. Deploy as web app
4. Get the deployment URL

Update script.js:

async function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        businessType: document.getElementById('businessType').value,
        currentAutomation: document.getElementById('currentAutomation').value,
        message: document.getElementById('message').value,
        preferredTime: document.getElementById('preferredTime').value,
        timestamp: new Date().toLocaleString()
    };
    
    try {
        await fetch('YOUR_GOOGLE_APPS_SCRIPT_URL', {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(formData)
        });
        
        showSuccessMessage();
        document.getElementById('bookingForm').reset();
        setTimeout(() => closeBookingModal(), 2000);
    } catch (error) {
        console.log('Submitted (no CORS error expected)');
    }
}
*/

// ===================== RECOMMENDED SETUP =====================
/*
EASIEST FOR BEGINNERS:
→ Use Formspree (no backend needed)
→ Go to formspree.io
→ Create form in 2 minutes
→ Get email notifications

BEST FOR AUTOMATION:
→ Use Zapier
→ Connect to email, CRM, Slack, SMS
→ Automate your follow-up workflows

BEST FOR HOSTING ON NETLIFY:
→ Use Netlify Forms
→ Automatic setup with Netlify
→ Built-in email notifications

FOR CUSTOM SOLUTION:
→ Build Node.js/Python backend
→ Use SendGrid or Mailgun for email
→ Store data in database
→ Full control and customization
*/

// ===================== TESTING YOUR INTEGRATION =====================
/*
1. Fill out the form with test data
2. Check browser console (F12) for errors
3. Verify submission was received:
   - Check email inbox
   - Check Zapier execution
   - Check Netlify Forms dashboard
   - Check your database

DEBUGGING TIPS:
- Check CORS errors in console
- Verify API endpoint is correct
- Check authentication credentials
- Test with curl or Postman first
- Add console.log() statements for debugging

Example curl test:
curl -X POST https://your-api.com/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Test","email":"test@example.com"}'
*/

console.log('%cGrowthmate Form Integration Guide Loaded', 'color: #6366f1; font-weight: bold;');
console.log('%cChoose your integration method from INTEGRATION_GUIDE.js', 'color: #818cf8;');
