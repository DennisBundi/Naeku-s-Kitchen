import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { sendWhatsAppNotification } from '@/lib/whatsapp'

export async function POST(request: NextRequest) {
    try {
        // Check if Supabase is configured
        if (!supabase) {
            console.error('Supabase client not initialized. Check environment variables.')
            return NextResponse.json(
                { error: 'Database not configured. Please contact support.' },
                { status: 500 }
            )
        }

        let body
        try {
            body = await request.json()
        } catch (parseError) {
            console.error('Error parsing request body:', parseError)
            return NextResponse.json(
                { error: 'Invalid request format' },
                { status: 400 }
            )
        }

        const { name, email, phone, event_date, guest_count, details } = body

        // Validate required fields
        if (!name || !email || !phone || !event_date || !details) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Insert into Supabase
        const { data, error: dbError } = await supabase
            .from('event_inquiries')
            .insert({
                name,
                email,
                phone,
                event_date,
                guest_count: guest_count ? parseInt(guest_count) : null,
                details,
                status: 'new',
            })
            .select()
            .single()

        if (dbError) {
            console.error('Database error:', dbError)
            return NextResponse.json(
                { error: 'Failed to save inquiry', details: dbError.message },
                { status: 500 }
            )
        }

        // Format WhatsApp message
        const whatsappMessage = `🎉 New Event Inquiry!

Name: ${name}
Email: ${email}
Phone: ${phone}
Event Date: ${event_date}
Guest Count: ${guest_count || 'Not specified'}
Details: ${details}`

        // Send WhatsApp notification (don't block on failure)
        let whatsappSent = false
        try {
            const whatsappResult = await sendWhatsAppNotification({
                message: whatsappMessage,
            })
            whatsappSent = whatsappResult.success
            if (!whatsappResult.success) {
                console.error('WhatsApp notification failed:', whatsappResult.error)
            }
        } catch (whatsappError) {
            console.error('WhatsApp notification error:', whatsappError)
            // Continue anyway - inquiry is saved in DB
        }

        return NextResponse.json(
            {
                success: true,
                data,
                whatsappSent,
            },
            { status: 201 }
        )
    } catch (error) {
        console.error('Error processing event inquiry:', error)
        // Always return JSON, never HTML
        return NextResponse.json(
            {
                error: 'Internal server error',
                details: error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 }
        )
    }
}

