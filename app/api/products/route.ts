import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
});

export async function GET() {
  try {
    // Fetch products from Stripe
    const products = await stripe.products.list({
      active: true,
      expand: ['data.default_price'],
    });

    // Format products for frontend
    const formattedProducts = products.data.map((product) => {
      const price = product.default_price as Stripe.Price;
      
      return {
        id: product.id,
        name: product.name,
        description: product.description || 'No description available',
        price: price?.unit_amount || 0, // Price in cents
        currency: price?.currency || 'jmd',
        images: product.images || [],
        metadata: product.metadata,
        active: product.active,
      };
    });

    return NextResponse.json({
      products: formattedProducts,
      success: true,
    });
  } catch (error: unknown) {
    console.error('Error fetching products from Stripe:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch products';
    return NextResponse.json(
      { 
        error: errorMessage,
        success: false,
      },
      { status: 500 }
    );
  }
}
