import MetaTags from '@/components/layout/MetaTags';
import ContactForm from '@/components/sections/ContactForm';
import { Mail, Phone, MessageCircle, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Contact() {
  return (
    <>
      <MetaTags
        title="Contact Us"
        description="Get in touch with Start2Solve. Request a quote, book a call, or send us a message. We're here to help transform your business with AI-powered solutions."
      />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-background via-background to-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ready to transform your business? We'd love to hear from you. Send us a message and we'll respond within
              24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a
                        href="mailto:contact@start2solve.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        contact@start2solve.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <a
                        href="tel:+1234567890"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <MessageCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">WhatsApp</h3>
                      <a
                        href="https://wa.me/1234567890"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        Chat with us on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="bg-gradient-to-br from-green-600/10 to-green-600/5 border border-green-600/20 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-3">Prefer WhatsApp?</h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  Get instant responses to your questions. Chat with our team directly on WhatsApp.
                </p>
                <Button
                  asChild
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Start WhatsApp Chat
                  </a>
                </Button>
              </div>

              {/* Calendly Placeholder */}
              <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-primary/20 rounded-2xl p-6">
                <div className="flex items-center mb-3">
                  <Calendar className="h-6 w-6 text-primary mr-2" />
                  <h3 className="text-xl font-bold">Schedule a Meeting</h3>
                </div>
                <p className="text-muted-foreground mb-4 text-sm">
                  Book a free 30-minute consultation to discuss your project and explore how we can help.
                </p>
                <Button
                  variant="outline"
                  className="w-full border-primary/50 hover:bg-primary/10"
                  onClick={() => {
                    // Placeholder for Calendly integration
                    alert('Meeting booking feature coming soon! Please contact us via email or WhatsApp.');
                  }}
                >
                  Book a Call
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Hours */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Office Hours</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold mb-2">Monday - Friday</h3>
                <p className="text-muted-foreground">9:00 AM - 6:00 PM (EST)</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold mb-2">Weekend Support</h3>
                <p className="text-muted-foreground">Email & WhatsApp Available</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              We typically respond to all inquiries within 24 hours during business days.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
