import { NextRequest, NextResponse } from 'next/server'
import { forwardInquiryMessage } from '@/lib/whatsapp'

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN!

/**
 * GET handler for webhook verification
 * Meta will call this when you set up the webhook to verify ownership
 */
export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url)
    const mode = searchParams.get('hub.mode')
    const token = searchParams.get('hub.verify_token')
    const challenge = searchParams.get('hub.challenge')

    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
        // Verification successful - return the challenge
        console.log('WhatsApp webhook verified successfully')
        return new NextResponse(challenge, { status: 200 })
    }

    console.error('WhatsApp webhook verification failed')
    return new NextResponse('Verification failed', { status: 403 })
}

/**
 * POST handler for incoming WhatsApp messages
 * Meta will call this whenever someone sends a message to your WhatsApp Business number
 */
export async function POST(req: NextRequest) {
    try {
        const body = await req.json()

        // Basic sanity check for WhatsApp webhook structure
        const entry = body?.entry?.[0]
        const changes = entry?.changes?.[0]
        const value = changes?.value
        const messages = value?.messages

        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            // No messages in this webhook call, return success anyway
            return NextResponse.json({ status: 'no_messages' }, { status: 200 })
        }

        const msg = messages[0]
        const from = msg.from // sender's WhatsApp number
        const type = msg.type // text, image, etc.

        let content = ''
        if (type === 'text') {
            content = msg.text?.body || ''
        } else {
            content = `[${type} message received]`
        }

        const profileName = value?.contacts?.[0]?.profile?.name ?? 'Unknown'

        // Build inquiry text
        const inquiryText = [
            '📥 *New WhatsApp Inquiry*',
            '',
            `👤 From: ${profileName} (${from})`,
            `💬 Message:`,
            content || '_(no text)_',
            '',
            `⏰ Received: ${new Date().toISOString()}`,
        ].join('\n')

        // Forward to your own WhatsApp number
        const forwardResult = await forwardInquiryMessage(inquiryText)

        if (!forwardResult.success) {
            console.error('Failed to forward WhatsApp message:', forwardResult.error)
            // Still return 200 to Meta so they don't retry
        }

        return NextResponse.json(
            {
                status: 'forwarded',
                forwarded: forwardResult.success,
            },
            { status: 200 }
        )
    } catch (err) {
        console.error('Error handling WhatsApp webhook:', err)
        // Return 200 to prevent Meta from retrying on our errors
        // But log the error for debugging
        return NextResponse.json(
            { status: 'error', error: err instanceof Error ? err.message : 'Unknown error' },
            { status: 200 }
        )
    }
}

