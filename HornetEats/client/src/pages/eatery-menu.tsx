import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { MenuItemCard } from "@/components/menu-item-card";
import { WaitTimeBadge } from "@/components/wait-time-badge";
import { ArrowLeft, MapPin, Clock, ShoppingBag } from "lucide-react";
import type { Eatery, MenuItem } from "@shared/schema";
import { useCart } from "@/lib/cart";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function EateryMenu() {
  const [, params] = useRoute("/eatery/:id");
  const eateryId = params?.id;
  const { toast } = useToast();
  const { items: cartItems, getTotalItems, getTotalAmount, addItem, eateryName: cartEateryName } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: eatery, isLoading: eateryLoading } = useQuery<Eatery>({
    queryKey: ['/api/eateries', eateryId],
    enabled: !!eateryId,
  });

  const { data: menuItems, isLoading: menuLoading } = useQuery<MenuItem[]>({
    queryKey: ['/api/eateries', eateryId, 'menu'],
    enabled: !!eateryId,
  });

  const isLoading = eateryLoading || menuLoading;

  // Get unique categories
  const categories = menuItems 
    ? Array.from(new Set(menuItems.map(item => item.category)))
    : [];

  // Filter items by selected category
  const filteredItems = selectedCategory
    ? menuItems?.filter(item => item.category === selectedCategory)
    : menuItems;

  const handleAddItem = (item: MenuItem) => {
    if (!eatery) return;
    
    addItem(item, eatery.id, eatery.name);
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your order`,
    });
  };

  const totalItems = getTotalItems();
  const totalAmount = getTotalAmount();

  if (!eateryId) {
    return <div>Invalid eatery</div>;
  }

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/">
            <Button size="icon" variant="ghost" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="font-heading font-bold text-lg flex-1 truncate">
            {eatery?.name || 'Menu'}
          </h1>
        </div>
      </header>

      {/* Eatery Banner */}
      {isLoading ? (
        <div className="max-w-md mx-auto px-4 py-6">
          <Skeleton className="h-32 w-full rounded-xl mb-4" />
        </div>
      ) : eatery ? (
        <div className="relative h-32 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
          {eatery.imageUrl && (
            <>
              <img 
                src={eatery.imageUrl} 
                alt={eatery.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </>
          )}
          
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="max-w-md mx-auto">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h2 className="font-heading font-bold text-2xl text-white leading-tight">
                  {eatery.name}
                </h2>
                {eatery.isOpen && (
                  <WaitTimeBadge waitTime={eatery.waitTime as 'low' | 'medium' | 'high'} />
                )}
              </div>
              
              <div className="flex flex-wrap items-center gap-3 text-sm text-white/90">
                {eatery.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{eatery.location}</span>
                  </div>
                )}
                {eatery.openHours && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{eatery.openHours}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Category Tabs */}
      {categories.length > 0 && (
        <div className="sticky top-[57px] z-40 bg-background border-b shadow-sm">
          <div className="max-w-md mx-auto px-4 py-3">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              <Button
                size="sm"
                variant={selectedCategory === null ? "default" : "outline"}
                onClick={() => setSelectedCategory(null)}
                className="whitespace-nowrap"
                data-testid="button-category-all"
              >
                All
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  size="sm"
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className="whitespace-nowrap"
                  data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Menu Items Grid */}
      <main className="max-w-md mx-auto px-4 py-6">
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="aspect-square w-full" />
                <div className="p-3 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </Card>
            ))}
          </div>
        ) : filteredItems && filteredItems.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {filteredItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAdd={() => handleAddItem(item)}
              />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <h3 className="font-heading font-semibold text-lg mb-2">No Items Found</h3>
            <p className="text-sm text-muted-foreground">
              No menu items available in this category
            </p>
          </Card>
        )}
      </main>

      {/* Order Summary Bar - Fixed Bottom */}
      {totalItems > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t shadow-2xl backdrop-blur-xl">
          <div className="max-w-md mx-auto px-4 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <ShoppingBag className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <div className="font-bold text-xl" data-testid="text-total-amount">
                  ${totalAmount.toFixed(2)}
                </div>
              </div>
              
              <Link href="/order-review">
                <Button 
                  size="lg" 
                  className="px-8"
                  data-testid="button-review-order"
                >
                  Review Order
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
