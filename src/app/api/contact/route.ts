import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import type { ContactForm } from '@/types'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const body: ContactForm = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate environment variables
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      )
    }

    try {
      // Send email using Resend
      await resend.emails.send({
        from: 'Contact Form <onboarding@resend.dev>',
        to: 'nextrouterdev@gmail.com',
        subject: `New contact form submission from ${body.name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
              New Contact Form Submission
            </h2>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong style="color: #495057;">Name:</strong> ${body.name}</p>
              <p><strong style="color: #495057;">Email:</strong> 
                <a href="mailto:${body.email}" style="color: #007bff;">${body.email}</a>
              </p>
              ${body.phone ? `<p><strong style="color: #495057;">Phone:</strong> 
                <a href="tel:${body.phone}" style="color: #007bff;">${body.phone}</a>
              </p>` : ''}
              ${body.budget ? `<p><strong style="color: #495057;">Budget:</strong> ${body.budget}</p>` : ''}
              ${body.timeline ? `<p><strong style="color: #495057;">Timeline:</strong> ${body.timeline}</p>` : ''}
            </div>
            
            <div style="background: #fff; border: 1px solid #dee2e6; padding: 20px; border-radius: 8px;">
              <h3 style="color: #495057; margin-top: 0;">Message:</h3>
              <p style="color: #212529; line-height: 1.6;">${body.message.replace(/\n/g, '<br>')}</p>
            </div>
            
            <div style="margin-top: 20px; padding: 15px; background: #e7f3ff; border-radius: 8px;">
              <p style="margin: 0; color: #0066cc; font-size: 14px;">
                <strong>Reply to this email</strong> to respond directly to ${body.name} at ${body.email}
              </p>
            </div>
          </div>
        `,
      })

      console.log('Contact form submission sent successfully:', {
        name: body.name,
        email: body.email,
        timestamp: new Date().toISOString()
      })
    } catch (emailError) {
      console.error('Failed to send email:', emailError)
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { message: 'Form submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing contact form:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}