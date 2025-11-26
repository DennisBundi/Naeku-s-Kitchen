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

        const {
            dishName,
            description,
            dietaryRequirements,
            servings,
            preferredDate,
            userId,
        } = body

        // Validate required fields
        if (!dishName || !description || !preferredDate) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Insert into Supabase
        const { data, error: dbError } = await supabase
            .from('custom_requests')
            .insert({
                user_id: userId || null,
                description: `${dishName}\n\n${description}`,
                dietary_requirements: dietaryRequirements || null,
                status: 'pending',
            })
            .select()
            .single()

        if (dbError) {
            console.error('Database error:', dbError)
            return NextResponse.json(
                { error: 'Failed to save request', details: dbError.message },
                { status: 500 }
            )
        }

        // Format WhatsApp message
        const whatsappMessage = `🍽️ New Meal Prep Request!

Dish: ${dishName}
Description: ${description}
Dietary Requirements: ${dietaryRequirements || 'None specified'}
Servings: ${servings || 'Not specified'}
Preferred Date: ${preferredDate}`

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
            // Continue anyway - request is saved in DB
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
        console.error('Error processing custom request:', error)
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

