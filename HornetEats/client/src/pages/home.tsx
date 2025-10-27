import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EateryCard } from "@/components/eatery-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShoppingBag, LogOut, UtensilsCrossed } from "lucide-react";
import { Link } from "wouter";
import type { Eatery } from "@shared/schema";
import { useCart } from "@/lib/cart";

export default function Home() {
  const { user, isLoading: authLoading } = useAuth();
  const { getTotalItems } = useCart();
  const cartItemCount = getTotalItems();

  const { data: eateries, isLoading: eateriesLoading } = useQuery<Eatery[]>({
    queryKey: ['/api/eateries'],
  });

  const isLoading = authLoading || eateriesLoading;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary border-b border-primary-border shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-lg text-primary-foreground leading-none">
                Sac State Eats
              </h1>
              <p className="text-xs text-primary-foreground/80">Campus Dining</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Cart Button */}
            {cartItemCount > 0 && (
              <Link href="/order-review">
                <Button 
                  size="icon" 
                  variant="secondary"
                  className="relative"
                  data-testid="button-cart"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                    {cartItemCount}
                  </span>
                </Button>
              </Link>
            )}

            {/* User Avatar */}
            <Avatar className="w-9 h-9 border-2 border-primary-foreground/20">
              <AvatarImage src={user?.profileImageUrl || undefined} className="object-cover" />
              <AvatarFallback className="bg-accent text-accent-foreground text-sm font-semibold">
                {user?.firstName?.charAt(0) || user?.email?.charAt(0)?.toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>

            {/* Logout Button */}
            <Button 
              size="icon" 
              variant="ghost"
              className="text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => window.location.href = '/api/logout'}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6">
        {/* Welcome Section */}
        <div className="mb-6">
          <h2 className="font-heading font-bold text-2xl mb-1">
            Welcome{user?.firstName ? `, ${user.firstName}` : ''}!
          </h2>
          <p className="text-muted-foreground">
            Choose from our campus eateries below
          </p>
        </div>

        {/* Eateries List */}
        <div className="space-y-4">
          {isLoading ? (
            <>
              {[1, 2, 3].map((i) => (
                <Card key={i} className="h-48 p-4">
                  <Skeleton className="w-12 h-12 rounded-full mb-2" />
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </Card>
              ))}
            </>
          ) : eateries && eateries.length > 0 ? (
            eateries.map((eatery) => (
              <EateryCard key={eatery.id} eatery={eatery} />
            ))
          ) : (
            <Card className="p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                  <UtensilsCrossed className="w-8 h-8 text-muted-foreground" />
                </div>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">No Eateries Available</h3>
              <p className="text-sm text-muted-foreground">
                Check back later for campus dining options
              </p>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
