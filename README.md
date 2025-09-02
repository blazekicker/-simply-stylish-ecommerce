# Simply Stylish - E-commerce Platform

A modern, feature-rich e-commerce platform built with Next.js, featuring Stripe payment integration and a beautiful video landing page.

## 🌟 Features

### 🎬 Video Landing Page
- Auto-playing background video with fallback poster
- Gradient text animations and glass morphism effects
- Interactive CTA buttons with hover animations
- Responsive design for all screen sizes

### 🛍️ Product Catalog
- Real-time product fetching from Stripe API
- Dynamic product grid with images and descriptions
- Interactive "Add to Cart" functionality
- Cart persistence with localStorage

### 🛒 Shopping Cart System
- Global cart state management with React Context
- Real-time cart counter in navigation
- Quantity controls and item management
- Cart persistence across page refreshes

### 💳 Checkout & Payments
- Secure Stripe payment processing
- Multiple delivery options:
  - 🏪 Store Pickup (FREE)
  - 🚛 Knutsford Express (J$5.00)
  - 🏍️ Local Courier (J$8.00)
- Dynamic total calculation with delivery costs
- JMD currency support for Jamaica

### 🎨 Beautiful UI/UX
- Flashy gradient navbar with animations
- Tailwind CSS for responsive styling
- shadcn/ui components for consistent design
- Glass morphism and backdrop blur effects

## 🚀 Tech Stack

- **Frontend**: Next.js 15.5.2 with TypeScript
- **Styling**: Tailwind CSS v3 + shadcn/ui
- **Payments**: Stripe SDK with React integration
- **State Management**: React Context API
- **Deployment**: Vercel-ready

## 🛠️ Setup & Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file with your Stripe keys:
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_your_key_here
   STRIPE_SECRET_KEY=sk_live_your_key_here
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:3000`

## 📦 Project Structure

```
my-app/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Video landing page
│   ├── products/          # Product catalog
│   ├── checkout/          # Shopping cart & checkout
│   └── api/               # API routes for Stripe
├── components/            # Reusable components
│   ├── navbar.tsx         # Navigation with cart
│   ├── cart-context.tsx   # Global cart state
│   ├── payment-form.tsx   # Stripe payment form
│   └── stripe-provider.tsx # Stripe configuration
└── public/               # Static assets
```

## 🎯 Key Features Breakdown

### Cart Management
- Add items from product pages
- Update quantities in checkout
- Remove items with confirmation
- Clear entire cart functionality

### Payment Processing
- Secure Stripe integration
- Multiple payment methods supported
- Real-time payment validation
- Success/error handling

### Delivery Options
- Flexible delivery system
- Cost calculation integration
- Jamaica-specific shipping options

## 🌍 Deployment

This project is optimized for Vercel deployment:

1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ for Jamaica's e-commerce needs

## Getting Started

First, run the development server:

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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
