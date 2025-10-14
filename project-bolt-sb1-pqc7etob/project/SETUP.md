# ShadowStream - Quick Setup Guide

## What's Been Built

A complete IPTV service website modeled after ShadowStream with:

### Core Features
- **Auto-rotating carousel** - Hero section with smooth transitions between images
- **Dual-tier pricing system**:
  - EHI File Packages: $14.99 (1mo), $29.99 (3mo), $44.99 (6mo), $59.99 (12mo)
  - Streaming Service: $3.45 (1 month)
- **Trial request system** - Integrates with your server API
- **Shopping cart** - With WHMCS checkout integration
- **Discord integration** - Fixed button in bottom-right corner
- **Complete page set**: Home, Channel List, FAQ, Contact, Cart, Trial

### Design
- Dark theme with neon green (#9EF01A) accents
- Fully responsive (mobile, tablet, desktop)
- Modern, sleek design matching the original ShadowStream site

## Quick Start

1. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your values:
   ```
   VITE_SERVER_API_URL=https://your-server.com
   VITE_WHMCS_URL=https://your-domain.com/whmcs
   VITE_DISCORD_INVITE_URL=https://discord.gg/your-code
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Development Mode**
   ```bash
   npm run dev
   ```
   Visit http://localhost:5173

4. **Production Build**
   ```bash
   npm run build
   ```
   Output: `dist/` folder

## Server API Endpoint

Your server needs to provide:

**Endpoint**: `POST /api/trial`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Trial sent successfully"
}
```

## WHMCS Product IDs

Update these in `src/utils/constants.ts` to match your WHMCS setup:
- EHI 1 Month: whmcsProductId: '1'
- EHI 3 Months: whmcsProductId: '2'
- EHI 6 Months: whmcsProductId: '3'
- EHI 12 Months: whmcsProductId: '4'
- Streaming 1 Month: whmcsProductId: '5'

## Key Files to Customize

### Prices & Products
`src/utils/constants.ts` - All pricing and product configuration

### Contact Email
- `src/pages/Contact.tsx` - Update support email
- `src/components/Footer.tsx` - Update footer email

### Carousel Images
`src/components/Carousel.tsx` - Replace placeholder images with your own

### Colors
Search and replace `#9EF01A` (primary green) and `#8DD019` (hover green) throughout the project

## Deployment to Your Server

1. Build the project: `npm run build`
2. Upload the `dist/` folder to your web server
3. Configure web server for React Router (see DEPLOYMENT.md)
4. Ensure SSL certificate is installed (HTTPS)
5. Update .env with production URLs

### Web Server Config (Nginx Example)
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

## User Flow

### Trial Request
1. User clicks "Free Trial" button
2. Fills out name and email
3. Form submits to your server via API
4. Server generates trial and sends email
5. User sees thank you page with Discord invitation

### Purchase Flow
1. User selects a plan (EHI or Streaming)
2. Item added to cart
3. User clicks "Proceed to Checkout"
4. Redirected to WHMCS with product details
5. WHMCS handles crypto payment via Atlos
6. Your server fulfills the order

## Testing Checklist

- [ ] Carousel rotates automatically (every 5 seconds)
- [ ] All navigation links work
- [ ] Mobile menu works on small screens
- [ ] Trial form submits successfully
- [ ] Cart adds items correctly
- [ ] WHMCS redirect works with product ID
- [ ] Discord button links to your server
- [ ] All pages are responsive
- [ ] Footer links are correct

## Important Notes

- **No Database on Frontend**: All data is handled by your server
- **Trial Generation**: Handled entirely by your backend
- **Payments**: Processed through WHMCS/Atlos
- **Discord URL**: Must be updated in .env or constants.ts
- **Placeholder Images**: Current images are from Pexels - replace with your own

## File Structure

```
src/
├── components/        # Reusable UI components
│   ├── Carousel.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── DiscordButton.tsx
│   ├── Features.tsx
│   ├── ContentShowcase.tsx
│   └── Pricing.tsx
├── pages/            # Page components
│   ├── Home.tsx
│   ├── Cart.tsx
│   ├── Trial.tsx
│   ├── ChannelList.tsx
│   ├── FAQ.tsx
│   └── Contact.tsx
├── utils/            # Helper functions
│   ├── constants.ts  # Configuration
│   ├── api.ts        # API calls
│   └── CartContext.tsx
└── types/            # TypeScript types
    └── index.ts
```

## Next Steps

1. Update `.env` with your actual URLs
2. Update WHMCS product IDs in constants.ts
3. Replace placeholder carousel images
4. Update contact email addresses
5. Test trial form with your server
6. Test WHMCS checkout flow
7. Deploy to your server
8. Configure web server for React Router
9. Set up SSL certificate
10. Test everything in production

## Support & Modifications

All configuration is centralized in:
- `src/utils/constants.ts` - Pricing, URLs, features
- `.env` - Environment-specific settings

For detailed deployment instructions, see `DEPLOYMENT.md`

---

**Production Ready**: The site builds successfully and is ready for deployment once you configure the environment variables and update the necessary URLs.
