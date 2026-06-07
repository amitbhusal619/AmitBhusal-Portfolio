import React from 'react';
import type { Metadata } from 'next';
import Contact from '../../components/sections/Contact';

/**
 * app/contact/page.tsx
 * Purpose: Contact route page.
 * Includes dynamic metadata definitions for indexing and exports the Contact layout section.
 */

export const metadata: Metadata = {
  title: 'Contact | Amit Bhusal - Full Stack Developer',
  description: 'Reach out to Amit Bhusal, a professional software engineer based in Kathmandu. Submit secure contact queries, copy direct contact coordinates, and discuss full stack collaborations.',
};

export default function ContactPage(): React.JSX.Element {
  return <Contact />;
}
