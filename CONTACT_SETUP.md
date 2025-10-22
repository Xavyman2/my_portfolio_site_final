# Contact Form Setup with Resend

This project uses Resend for handling contact form submissions. Follow these steps to set it up:

## 1. Get a Resend API Key

1. Go to [https://resend.com](https://resend.com)
2. Sign up for a free account
3. Navigate to API Keys in your dashboard
4. Create a new API key
5. Copy the API key

## 2. Configure Environment Variables

1. Copy `.env.example` to `.env.local`
2. Replace `your_resend_api_key_here` with your actual Resend API key
3. Update `CONTACT_EMAIL` if needed (currently set to nextrouterdev@gmail.com)

```bash
cp .env.example .env.local
```

## 3. Domain Verification (For Production)

For production use, you'll need to:

1. Add your domain to Resend
2. Verify your domain ownership
3. Update the "from" email address in `/src/app/api/contact/route.ts`
4. Change from `onboarding@resend.dev` to your verified domain email

## 4. Testing

You can test the contact form locally:

1. Start the development server: `npm run dev`
2. Navigate to `/contact`
3. Fill out and submit the form
4. Check your email for the submission

## Contact Information

The contact page displays:
- **Email**: nextrouterdev@gmail.com
- **Phone**: +256 754 425 315
- **WhatsApp**: +256 772 836 495

## Features

- Form validation with Zod
- Professional HTML email templates
- Error handling and user feedback
- Mobile-responsive design
- WhatsApp integration