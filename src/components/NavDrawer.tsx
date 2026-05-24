"use client";

import Link from 'next/link';
import styles from './NavDrawer.module.css';
import Drawer from './Drawer';
import { useUI } from '@/context/UIContext';
import { useSession } from 'next-auth/react';
import { useState } from 'react';

export default function NavDrawer() {
  const { data: session } = useSession();
  const { activeDrawer, closeDrawer } = useUI();
  const [openSection, setOpenSection] = useState<string | null>('jewellery');

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const sections = {
    jewellery: {
      title: 'GLINT',
      links: [
        { name: 'All Jewellery', href: '/collections/all-jewellery' },
        { name: 'Best Sellers', href: '/collections/best-sellers' },
        { name: 'Bracelets', href: '/collections/bracelets' },
        { name: 'Chains', href: '/collections/chains' },
        { name: 'Earrings', href: '/collections/earrings' },
        { name: 'Pendants', href: '/collections/pendants' },
        { name: 'Rings', href: '/collections/rings' },
      ]
    },
    apparel: {
      title: 'GLINT APPAREL (COMING SOON)',
      links: [
        { name: 'All Apparel', href: '/collections/all-apparel' },
        { name: 'Glint Core Collection 1.0', href: '/collections/glint-core-collection-1.0' },
        { name: 'Cult Classic', href: '/collections/cult-classic' },
        { name: 'T-shirts', href: '/collections/t-shirts' },
        { name: 'Shirts', href: '/collections/shirts' },
        { name: 'Hoodies', href: '/collections/hoodies' },
      ]
    }
  };

  const utilityLinks = [
    { 
      name: session ? 'My Account' : 'Login / Register', 
      href: session ? '/account' : '/account/login' 
    },
    { name: 'Members Club', href: '/members' },
    { name: 'Wishlist', href: '/account/wishlist' },
    { name: 'Contact', href: '/contact' },
    { name: 'Track Order', href: '/account' }, // Pointing to account for tracking
    { name: 'FAQ', href: '/faq' },
  ];

  return (
    <Drawer 
      side="left" 
      isOpen={activeDrawer === 'nav'} 
      onClose={closeDrawer} 
      title="MENU"
    >
      <div className={styles.navContainer}>
        {/* Accordion Sections */}
        <div className={styles.accordionGroup}>
          {/* GLINT (Jewellery) - Keep as accordion */}
          <div className={styles.section}>
            <button 
              className={`${styles.sectionTitle} ${openSection === 'jewellery' ? styles.active : ''}`}
              onClick={() => toggleSection('jewellery')}
            >
              {sections.jewellery.title}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.chevron}><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            {openSection === 'jewellery' && (
              <div className={styles.links}>
                {sections.jewellery.links.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href} 
                    className={styles.link}
                    onClick={closeDrawer}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* GLINT APPAREL - Direct Link to Coming Soon */}
          <div className={styles.section}>
            <Link 
              href="/apparel-coming-soon" 
              className={styles.sectionTitle}
              onClick={closeDrawer}
            >
              GLINT APPAREL (COMING SOON)
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.arrow}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
          </div>
        </div>

        {/* Utility Links */}
        <div className={styles.utility}>
          {utilityLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={styles.utilityLink}
              onClick={closeDrawer}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className={styles.footer}>
          <div className={styles.socials}>
            <a href="https://instagram.com/glint" target="_blank" rel="noopener noreferrer">INSTAGRAM</a>
            <a href="https://facebook.com/glint" target="_blank" rel="noopener noreferrer">FACEBOOK</a>
          </div>
        </div>
      </div>
    </Drawer>
  );
}
