'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Copy, Check, Loader2 } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';
import GlitchText from '../ui/GlitchText';
import ScrollReveal from '../ui/ScrollReveal';

/**
 * components/sections/Contact.tsx
 * Purpose: Interactive contact form and clipboard utilities.
 * Validates entries using React Hook Form + Zod, animations, floating label positions, and copy checks via CSS :has().
 */

// Define form schema validation using Zod
const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please provide a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact(): React.JSX.Element {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    }
  });

  // Watch field values to handle label animations when inputs are filled
  const nameValue = watch('name');
  const emailValue = watch('email');
  const messageValue = watch('message');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('amitbhusal619@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitSuccess(false);

    // Simulate backend network latency
    await new Promise((resolve) => setTimeout(resolve, 1800));

    /* ── SUPABASE BACKEND PLACEHOLDER ────────────────
     * TODO: Replace console.log with Supabase insert:
     * const { error } = await supabase
     *   .from('messages')
     *   .insert({ name, email, message, created_at: new Date() })
     * Add 'messages' table: id, name, email, message, created_at, read (bool)
     * Also: Add Supabase Edge Function to trigger email notification
     * ─────────────────────────────────────────────── */
    console.log('Sending message to database:', data);

    setIsSubmitting(false);
    setSubmitSuccess(true);
    reset();
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  return (
    <section className="min-h-screen w-full bg-black py-32 px-6 flex items-center justify-center relative select-none">
      
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-24 relative z-10">
        
        {/* Left Column: Heading and Clipboard Copy */}
        <div className="flex flex-col items-start justify-start select-none">
          
          <span className="font-mono text-xs text-text-muted uppercase tracking-[0.2em] mb-4 block">
            {"// GET IN TOUCH"}
          </span>

          <h2 className="font-syne text-[42px] md:text-[64px] font-black text-white leading-[1.05] tracking-tight mb-8">
            <span className="block">{"Let's Build"}</span>
            <span className="block">Something</span>
            
            {/* Drawn Underline Title */}
            <span className="relative inline-block text-white">
              Great.
              <span className="absolute left-0 bottom-[8px] w-full h-[6px] md:h-[8px]">
                <svg className="w-full h-full" viewBox="0 0 160 10" fill="none" preserveAspectRatio="none">
                  <motion.path
                    d="M 2 5 Q 80 8, 158 5"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.4, ease: 'easeInOut' }}
                  />
                </svg>
              </span>
            </span>
          </h2>

          <p className="font-sans text-[15px] md:text-[16px] text-text-secondary leading-relaxed max-w-[440px] mb-12 font-light">
            If you want to collaborate on a software stack, discuss Next.js architecture, or just share a coffee, drop a line.
          </p>

          {/* Email Clipboard block utilizing :has() checkmark states */}
          <div className="copy-button-container relative flex flex-col items-start gap-2 select-none">
            <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest block">
              Direct Inquiries
            </span>
            <div className="flex items-center gap-3 bg-[#070707] border border-border-subtle hover:border-text-secondary transition-colors duration-300 px-4 py-3 select-all">
              {/* Checkbox used for CSS :has() checkmark selection */}
              <input
                type="checkbox"
                checked={copied}
                readOnly
                id="email-checkbox"
                className="hidden"
              />
              
              <span className="font-mono text-[13px] md:text-[14px] text-white select-all">
                amitbhusal619@gmail.com
              </span>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="text-text-secondary hover:text-white p-1 ml-2 transition-transform active:scale-90 relative"
                aria-label="Copy email address"
              >
                {/* Stacked icons inside :has() matching */}
                <div className="relative w-4 h-4 flex items-center justify-center">
                  <span className="copy-icon absolute transition-all duration-300 opacity-100 scale-100">
                    <Copy size={15} />
                  </span>
                  <span className="checkmark-icon absolute transition-all duration-300 opacity-0 scale-75 text-green-400">
                    <Check size={15} />
                  </span>
                </div>
              </button>
            </div>
            
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-mono text-[10px] text-green-400 uppercase tracking-widest mt-1.5"
              >
                Address Copied!
              </motion.span>
            )}
          </div>

        </div>

        {/* Right Column: Validation Contact Form */}
        <div className="border border-border-subtle bg-bg-card p-8 md:p-10 rounded-xl relative select-none">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 flex flex-col w-full select-none">
            
            {/* Name input */}
            <div className={`form-group border-b border-border-subtle py-2 ${nameValue ? 'has-value' : ''}`}>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                {...register('name')}
                autoComplete="off"
                className="w-full bg-transparent border-none outline-none text-white font-sans text-sm pt-4 pb-1 select-none focus:ring-0"
              />
              {errors.name && (
                <p className="font-mono text-[10px] text-red-500 uppercase tracking-wider mt-1.5">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email input */}
            <div className={`form-group border-b border-border-subtle py-2 ${emailValue ? 'has-value' : ''}`}>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                {...register('email')}
                autoComplete="off"
                className="w-full bg-transparent border-none outline-none text-white font-sans text-sm pt-4 pb-1 select-none focus:ring-0"
              />
              {errors.email && (
                <p className="font-mono text-[10px] text-red-500 uppercase tracking-wider mt-1.5">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Message textarea */}
            <div className={`form-group border-b border-border-subtle py-2 ${messageValue ? 'has-value' : ''}`}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={4}
                {...register('message')}
                className="w-full bg-transparent border-none outline-none text-white font-sans text-sm pt-4 pb-1 resize-none select-none focus:ring-0"
              />
              {errors.message && (
                <p className="font-mono text-[10px] text-red-500 uppercase tracking-wider mt-1.5">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Success notification banner */}
            {submitSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/5 border border-white/20 p-4 font-mono text-[11px] text-white uppercase tracking-wider text-center"
              >
                {"✓ Message received. We'll be in touch soon."}
              </motion.div>
            )}

            {/* Submit Button */}
            <div className="pt-4 mt-auto">
              <MagneticButton
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-white hover:bg-white/95 disabled:bg-white/35 disabled:cursor-not-allowed text-black font-sans font-semibold text-sm uppercase tracking-wider"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2 select-none">
                    <Loader2 size={16} className="animate-spin" />
                    Sending
                  </span>
                ) : (
                  'Transmit Message'
                )}
              </MagneticButton>
            </div>

          </form>
        </div>

      </div>

    </section>
  );
}
