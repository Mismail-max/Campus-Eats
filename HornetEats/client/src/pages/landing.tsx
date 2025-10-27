import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { UtensilsCrossed, Clock, ShoppingBag, CheckCircle2 } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-primary py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/90"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center">
              <UtensilsCrossed className="w-10 h-10 text-accent-foreground" />
            </div>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Sac State Food Ordering
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Skip the lines. Pre-order your meals from campus eateries and pick them up when they're ready.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg px-8 py-6 h-auto font-semibold"
            onClick={() => window.location.href = '/api/login'}
            data-testid="button-login"
          >
            Get Started
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 text-center hover-elevate">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <UtensilsCrossed className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">Browse Menus</h3>
            <p className="text-sm text-muted-foreground">
              View all campus eateries and their complete menus in one place
            </p>
          </Card>

          <Card className="p-6 text-center hover-elevate">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">Check Wait Times</h3>
            <p className="text-sm text-muted-foreground">
              See real-time wait times before you order to plan your day
            </p>
          </Card>

          <Card className="p-6 text-center hover-elevate">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">Pre-Order Food</h3>
            <p className="text-sm text-muted-foreground">
              Place your order ahead of time and skip the physical lines
            </p>
          </Card>

          <Card className="p-6 text-center hover-elevate">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">Track Orders</h3>
            <p className="text-sm text-muted-foreground">
              Get notified when your food is ready for pickup
            </p>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-muted py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">
            Ready to save time?
          </h2>
          <p className="text-muted-foreground mb-8">
            Sign in with your Sac State account to start ordering
          </p>
          <Button 
            size="lg" 
            variant="default"
            className="text-lg px-8 py-6 h-auto font-semibold"
            onClick={() => window.location.href = '/api/login'}
            data-testid="button-login-cta"
          >
            Sign In Now
          </Button>
        </div>
      </div>
    </div>
  );
}
