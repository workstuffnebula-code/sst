# ShadowStream - Deployment Guide

## Overview

This is a React-based IPTV service website with dual-tier pricing (EHI Files and Streaming Services), integrated with your server for trial requests and WHMCS for crypto payments.

## Features

- Auto-rotating carousel hero section
- Dual pricing system (EHI packages and Streaming service)
- Trial request system with server integration
- Shopping cart with WHMCS checkout
- Discord community integration
- Fully responsive design
- Channel list, FAQ, and contact pages

## Environment Configuration

1. Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```

2. Update the `.env` file with your actual values:

```env
VITE_SERVER_API_URL=https://your-server.com
VITE_WHMCS_URL=https://your-domain.com/whmcs
VITE_DISCORD_INVITE_URL=https://discord.gg/your-invite-code
```

### Environment Variables Explained:

- `VITE_SERVER_API_URL`: Your server's base URL that handles trial requests
- `VITE_WHMCS_URL`: Your WHMCS installation URL for payment processing
- `VITE_DISCORD_INVITE_URL`: Your Discord server invite link

## Server API Requirements

Your server needs to expose a POST endpoint at `/api/trial` that:

1. Accepts JSON payload with:
   - `name` (string)
   - `email` (string)

2. Returns JSON response:
   - `success` (boolean)
   - `message` (string)

Example endpoint:
```
POST https://your-server.com/api/trial
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

## WHMCS Configuration

Update the `whmcsProductId` values in `src/utils/constants.ts` to match your WHMCS product IDs:

- EHI 1 Month: Product ID 1
- EHI 3 Months: Product ID 2
- EHI 6 Months: Product ID 3
- EHI 12 Months: Product ID 4
- Streaming 1 Month: Product ID 5

## Building for Production

1. Install dependencies:
```bash
npm install
```

2. Build the project:
```bash
npm run build
```

The production files will be in the `dist/` folder.

## Deployment to Your Server

### Option 1: Static File Server (Nginx/Apache)

1. Upload the contents of the `dist/` folder to your web server
2. Configure your web server to serve the files
3. Set up URL rewriting for React Router (see below)

#### Nginx Configuration Example:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

#### Apache Configuration (.htaccess):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Option 2: Node.js Server

If you want to serve the site with Node.js:

1. Install a static file server:
```bash
npm install -g serve
```

2. Serve the dist folder:
```bash
serve -s dist -l 3000
```

## Important Configuration Updates

### Update Pricing (if needed)

Edit `src/utils/constants.ts` to modify:
- Product prices
- Product features
- WHMCS product IDs

### Update Discord URL

Set your actual Discord invite URL in the `.env` file or directly in `src/utils/constants.ts`

### Update Contact Email

Edit the email address in:
- `src/pages/Contact.tsx` (line with `mailto:support@shadowstream.com`)
- `src/components/Footer.tsx` (same email reference)

## Testing Before Deployment

1. Test the development version:
```bash
npm run dev
```

2. Test the production build locally:
```bash
npm run build
npm run preview
```

3. Test all functionality:
   - Navigation between pages
   - Carousel auto-rotation
   - Trial form submission (requires server running)
   - Add to cart functionality
   - WHMCS checkout redirect
   - Discord button links

## Server-Side Trial Integration

Your server should:
1. Receive the trial request via POST to `/api/trial`
2. Generate the trial file
3. Send the trial file via email to the provided address
4. Return a success response to the frontend

Example server response:
```json
{
  "success": true,
  "message": "Trial file has been sent to your email"
}
```

## Customization

### Change Colors

The primary accent color is neon green (`#9EF01A`). To change it:
1. Search for `#9EF01A` in all files
2. Replace with your desired color
3. Also update hover state color `#8DD019`

### Update Carousel Images

Edit `src/components/Carousel.tsx` and replace the Pexels URLs with your own images.

### Modify Pricing Plans

Edit `src/utils/constants.ts`:
- Update prices
- Add/remove features
- Change duration options

## Troubleshooting

### Issue: Pages show blank on refresh
**Solution**: Ensure your server is configured for client-side routing (see Nginx/Apache config above)

### Issue: Trial form not working
**Solution**: Check that `VITE_SERVER_API_URL` is correct and your server is running

### Issue: Cart checkout not redirecting
**Solution**: Verify `VITE_WHMCS_URL` is correct and WHMCS is accessible

### Issue: Discord button not working
**Solution**: Update `VITE_DISCORD_INVITE_URL` with your actual invite link

## File Structure

```
project/
├── src/
│   ├── components/     # Reusable components
│   ├── pages/          # Page components
│   ├── utils/          # Utilities and constants
│   └── types/          # TypeScript type definitions
├── public/             # Static assets
├── dist/               # Production build output
└── .env                # Environment variables
```

## Support

For technical issues with the website itself, check:
1. Browser console for errors
2. Network tab for failed API calls
3. Server logs for backend issues
4. WHMCS logs for payment issues

## Production Checklist

Before going live:
- [ ] Update all environment variables in `.env`
- [ ] Update WHMCS product IDs
- [ ] Test trial form with actual server
- [ ] Test payment flow with WHMCS
- [ ] Verify Discord invite link works
- [ ] Update contact email addresses
- [ ] Test on mobile devices
- [ ] Test all navigation links
- [ ] Set up SSL certificate (HTTPS)
- [ ] Configure server for React Router
- [ ] Test cross-browser compatibility

## License

Proprietary - All rights reserved
