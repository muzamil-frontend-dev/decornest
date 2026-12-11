import { Metadata } from 'next';

export const siteMetadata: Metadata = {
  title: {
    default: 'DecorNest - Premium Furniture Store',
    template: '%s | DecorNest'
  },
  description: 'Shop premium furniture for your home. Browse sofas, chairs, beds, tables and more. Free shipping on orders over $299.',
  keywords: ['furniture', 'home decor', 'sofas', 'chairs', 'beds', 'tables', 'online furniture store'],
  authors: [{ name: 'DecorNest' }],
  creator: 'DecorNest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://decornest.com',
    siteName: 'DecorNest',
    title: 'DecorNest - Premium Furniture Store',
    description: 'Shop premium furniture for your home. Free shipping on orders over $299.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'DecorNest Furniture'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DecorNest - Premium Furniture Store',
    description: 'Shop premium furniture for your home. Free shipping on orders over $299.',
    images: ['/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true
  }
};
