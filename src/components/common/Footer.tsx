'use client';

import React from 'react';
import Link from 'next/link';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '@/components/icons/BrandIcons';
import { Mail } from 'lucide-react';

const socialLinks = [
  { href: 'https://github.com/koenvorsters', icon: GithubIcon, label: 'GitHub' },
  { href: 'https://linkedin.com', icon: LinkedinIcon, label: 'LinkedIn' },
  { href: 'https://twitter.com', icon: TwitterIcon, label: 'Twitter' },
  { href: 'mailto:koen@example.com', icon: Mail, label: 'Email' },
];

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary border-t border-text-muted/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {/* Logo & Info */}
          <div className="text-center md:text-left">
            <Link href="/" className="text-xl font-bold tracking-tight text-text-main">
              Koen<span className="text-accent"> Vorsters</span>
            </Link>
            <p className="mt-4 text-sm text-text-muted max-w-xs mx-auto md:mx-0">
              Product Engineer specializing in AI, IoT, and full-stack development. 
              Building the future of digital solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-text-muted hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="flex justify-center md:justify-end space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-text-main/5 text-text-muted hover:text-accent hover:bg-accent/5 transition-all"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-text-muted/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-muted">
            © {currentYear} Koen Vorsters. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-text-muted">
            <Link href="/privacy" className="hover:text-text-main">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-text-main">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
