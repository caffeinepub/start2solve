import MetaTags from '@/components/layout/MetaTags';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { User, CreditCard, Package, Settings } from 'lucide-react';

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();

  return (
    <>
      <MetaTags
        title="Dashboard"
        description="Manage your Start2Solve account, subscriptions, and access to AI-powered products."
      />

      <section className="pt-32 pb-20 min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

            {!isAuthenticated ? (
              <div className="bg-card border border-border rounded-2xl p-12 text-center">
                <h2 className="text-2xl font-bold mb-4">Authentication Required</h2>
                <p className="text-muted-foreground mb-6">
                  Please log in to access your dashboard and manage your account.
                </p>
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold">
                  Log In
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Placeholder Dashboard Sections */}
                {[
                  { icon: User, title: 'Profile', description: 'Manage your account details' },
                  { icon: Package, title: 'Products', description: 'Access your AI tools' },
                  { icon: CreditCard, title: 'Subscription', description: 'Manage billing and plans' },
                  { icon: Settings, title: 'Settings', description: 'Configure preferences' },
                ].map((section, index) => (
                  <div
                    key={index}
                    className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <section.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{section.title}</h3>
                    <p className="text-sm text-muted-foreground">{section.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Future Integration Notes */}
            <div className="mt-12 bg-accent/5 border border-border rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4">Coming Soon</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Full user authentication and profile management</li>
                <li>• Subscription management and billing</li>
                <li>• Product access and usage analytics</li>
                <li>• Team collaboration features</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
