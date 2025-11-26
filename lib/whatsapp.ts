const WHATSAPP_ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN!
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID!
const WHATSAPP_FORWARD_TO = process.env.WHATSAPP_FORWARD_TO || '254113303583'
const WHATSAPP_API_BASE = 'https://graph.facebook.com/v21.0' // adjust version if needed

export interface WhatsAppMessageOptions {
    message: string
    recipient?: string
}

/**
 * Send a WhatsApp message using WhatsApp Cloud API
 */
export async function sendWhatsAppNotification(
    options: WhatsAppMessageOptions
): Promise<{ success: boolean; error?: string; messageId?: string }> {
    // Check if WhatsApp Cloud API is configured
    if (!WHATSAPP_ACCESS_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
        console.error('WhatsApp Cloud API not configured. Check environment variables.')
        return {
            success: false,
            error: 'WhatsApp service not configured. Please check environment variables.',
        }
    }

    const recipient = options.recipient || WHATSAPP_FORWARD_TO
    // Remove + if present, ensure it's just the number
    const formattedRecipient = recipient.replace(/^\+/, '')

    const url = `${WHATSAPP_API_BASE}/${WHATSAPP_PHONE_NUMBER_ID}/messages`

    const payload = {
        messaging_product: 'whatsapp',
        to: formattedRecipient,
        type: 'text',
        text: {
            body: options.message,
        },
    }

    try {
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        })

        if (!res.ok) {
            const errorText = await res.text()
            console.error('Failed to send WhatsApp message:', res.status, errorText)
            return {
                success: false,
                error: `WhatsApp API error: ${res.status} - ${errorText}`,
            }
        }

        const data = await res.json()
        console.log('WhatsApp message sent successfully:', data.messages?.[0]?.id)
        return {
            success: true,
            messageId: data.messages?.[0]?.id,
        }
    } catch (error) {
        console.error('Error sending WhatsApp message:', error)
        const errorMessage =
            error instanceof Error ? error.message : 'Unknown error occurred'
        return {
            success: false,
            error: errorMessage,
        }
    }
}

/**
 * Forward an inquiry message to your personal WhatsApp number
 * Used by the webhook when receiving incoming messages
 */
export async function forwardInquiryMessage(bodyText: string): Promise<{
    success: boolean
    error?: string
    messageId?: string
}> {
    return sendWhatsAppNotification({
        message: bodyText,
        recipient: WHATSAPP_FORWARD_TO,
    })
}

