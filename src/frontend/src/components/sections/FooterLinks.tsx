import { Link } from '@tanstack/react-router';
import { SiFacebook, SiX, SiLinkedin, SiInstagram, SiGithub } from 'react-icons/si';
import { Mail, Phone, Heart } from 'lucide-react';

export default function FooterLinks() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' ? window.location.hostname : 'start2solve';

  const footerSections = [
    {
      title: 'Services',
      links: [
        { name: 'Website Development', path: '/services' },
        { name: 'Mobile App Development', path: '/services' },
        { name: 'AI Tool Development', path: '/services' },
        { name: 'Custom Software', path: '/services' },
      ],
    },
    {
      title: 'Products',
      links: [
        { name: 'Auto Apply Jobs AI', path: '/products' },
        { name: 'AI Business Advisor', path: '/products' },
        { name: 'AI Music Creation', path: '/products' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
        { name: 'Dashboard', path: '/dashboard' },
      ],
    },
  ];

  const socialLinks = [
    { icon: SiFacebook, href: '#', label: 'Facebook' },
    { icon: SiX, href: '#', label: 'X (Twitter)' },
    { icon: SiLinkedin, href: '#', label: 'LinkedIn' },
    { icon: SiInstagram, href: '#', label: 'Instagram' },
    { icon: SiGithub, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <img
              src="/assets/generated/start2solve-logo.dim_200x60.png"
              alt="Start2Solve"
              className="h-10 w-auto mb-4"
            />
            <p className="text-muted-foreground mb-6 max-w-md">
              AI-first technology company delivering cutting-edge solutions for businesses worldwide. Transform your
              vision into reality with our expert team.
            </p>
            <div className="space-y-2">
              <a
                href="mailto:contact@start2solve.com"
                className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-4 w-4 mr-2" />
                contact@start2solve.com
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="h-4 w-4 mr-2" />
                +1 (234) 567-890
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-foreground mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright & Attribution */}
            <div className="text-sm text-muted-foreground text-center md:text-left">
              <p>© {currentYear} Start2Solve. All rights reserved.</p>
              <p className="mt-1">
                Built with <Heart className="inline h-4 w-4 text-red-500 fill-red-500" /> using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                    appIdentifier
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  caffeine.ai
                </a>
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
