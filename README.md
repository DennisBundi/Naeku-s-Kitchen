This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, set up your environment variables. Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required environment variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `WHATSAPP_VERIFY_TOKEN` - Your webhook verification token (choose any secure string)
- `WHATSAPP_ACCESS_TOKEN` - Your WhatsApp Cloud API long-lived access token
- `WHATSAPP_PHONE_NUMBER_ID` - Your WhatsApp Business Phone Number ID
- `WHATSAPP_FORWARD_TO` - Your personal WhatsApp number (format: `254113303583` - no + sign)

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## WhatsApp Automation Setup

This project includes WhatsApp automation using Meta's WhatsApp Cloud API. The system:
- **Sends notifications** when customers submit event inquiries or custom meal requests through the website forms
- **Receives incoming messages** via webhook and forwards them to your personal WhatsApp number

### WhatsApp Cloud API Setup

#### Phase 1: Meta Business Manager Setup

1. Go to [Meta Business Manager](https://business.facebook.com/)
2. Navigate to **WhatsApp** → **Getting Started**
3. Create a WhatsApp App and get:
   - `WHATSAPP_PHONE_NUMBER_ID` - Your WhatsApp Business Phone Number ID
   - `WHATSAPP_ACCESS_TOKEN` - Long-lived access token (generate from App Dashboard)
   - `WHATSAPP_VERIFY_TOKEN` - Choose any secure string (you'll use this for webhook verification)

#### Phase 2: Webhook Configuration

1. **Deploy your Next.js app** (or use a tunnel like ngrok for local testing)
2. **Set up the webhook** in Meta Business Manager:
   - Callback URL: `https://yourdomain.com/api/webhooks/whatsapp`
   - Verify Token: The same value as `WHATSAPP_VERIFY_TOKEN` in your `.env.local`
   - Subscribe to: `messages` event
3. **Test the webhook** - Meta will send a GET request to verify ownership

#### Phase 3: Local Testing (Development)

For local development, use a tunnel service:

```bash
# Using ngrok
ngrok http 3000

# Or using Cloudflare Tunnel
cloudflared tunnel --url http://localhost:3000
```

Use the tunnel URL as your webhook callback URL in Meta Business Manager.

#### Phase 4: Environment Variables

Add these to your `.env.local`:

```env
WHATSAPP_VERIFY_TOKEN=your_secure_verify_token_here
WHATSAPP_ACCESS_TOKEN=your_long_lived_access_token_here
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id_here
WHATSAPP_FORWARD_TO=254113303583
```

**Note**: `WHATSAPP_FORWARD_TO` should be in international format without the `+` sign (e.g., `254113303583`).

### How It Works

1. **Form Submissions**: When customers submit event inquiries or custom meal requests, the system automatically sends a formatted WhatsApp message to your personal number.

2. **Incoming Messages**: When someone sends a WhatsApp message to your business number:
   - Meta sends a webhook POST to `/api/webhooks/whatsapp`
   - The system extracts the message and sender info
   - Forwards a formatted notification to your personal WhatsApp number

For more information, see the [WhatsApp Cloud API documentation](https://developers.facebook.com/docs/whatsapp/cloud-api).

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
