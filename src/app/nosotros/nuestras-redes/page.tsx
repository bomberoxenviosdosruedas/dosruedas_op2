
'use client';

import React from 'react';
import SocialHero from '@/components/social/social-hero';
import SocialFeed from '@/components/social/social-feed';
import NewsletterSignup from '@/components/social/newsletter-signup';

export default function NuestrasRedesPage() {
  return (
    <div className="pt-16">
      <SocialHero />
      <SocialFeed />
      <NewsletterSignup />
    </div>
  );
}
