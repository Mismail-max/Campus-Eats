import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Minus, Plus, Trash2, MapPin, Clock } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useAuth } from "@/hooks/useAuth";

interface OrderPayload {
  eateryId: string;
  items: Array<{
    menuItemId: string;
    quantity: number;
    price: string;
  }>;
}

export default function OrderReview() {
  const [, setLocation] = useLocation();
  const { items, eateryId, eateryName, updateQuantity, removeItem, clearCart, getTotalAmount } = useCart();
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: OrderPayload) => {
      const response = await apiRequest('POST', '/api/orders', orderData);
      return await response.json();
    },
    onSuccess: (data: any) => {
      clearCart();
      toast({
        title: "Order Placed!",
        description: "Your order has been submitted successfully",
      });
      setLocation(`/order-status/${data.id}`);
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to place order. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePlaceOrder = () => {
    if (!eateryId || items.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to your cart before placing an order",
        variant: "destructive",
      });
      return;
    }

    const orderData: OrderPayload = {
      eateryId,
      items: items.map(item => ({
        menuItemId: item.menuItem.id,
        quantity: item.quantity,
        price: item.menuItem.price,
      })),
    };

    createOrderMutation.mutate(orderData);
  };

  const subtotal = getTotalAmount();
  const tax = subtotal * 0.0825; // 8.25% tax
  const total = subtotal + tax;
  const estimatedMinutes = 12 + Math.floor(items.reduce((sum, item) => sum + item.quantity, 0) / 3);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-background border-b shadow-sm">
          <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
            <Link href="/">
              <Button size="icon" variant="ghost" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="font-heading font-bold text-lg">Review Order</h1>
          </div>
        </header>

        <div className="max-w-md mx-auto px-4 py-16 text-center">
          <Card className="p-8">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="font-heading font-bold text-xl mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">
              Add some items from our eateries to get started
            </p>
            <Link href="/">
              <Button data-testid="button-browse-eateries">Browse Eateries</Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <Link href={eateryId ? `/eatery/${eateryId}` : "/"}>
            <Button size="icon" variant="ghost" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="font-heading font-bold text-lg">Review Order</h1>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Pickup Location */}
        <Card className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Pickup Location</h3>
              <p className="text-sm text-muted-foreground">{eateryName}</p>
            </div>
          </div>
        </Card>

        {/* Order Items */}
        <div className="space-y-3">
          <h2 className="font-heading font-bold text-lg">Order Items</h2>
          
          {items.map((item) => (
            <Card key={item.menuItem.id} className="p-4" data-testid={`card-cart-item-${item.menuItem.id}`}>
              <div className="flex gap-3">
                {/* Item Image */}
                <div className="w-16 h-16 rounded-md overflow-hidden bg-muted flex-shrink-0">
                  {item.menuItem.imageUrl ? (
                    <img 
                      src={item.menuItem.imageUrl} 
                      alt={item.menuItem.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10"></div>
                  )}
                </div>

                {/* Item Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold leading-tight mb-1">{item.menuItem.name}</h3>
                  <p className="text-sm font-bold text-primary">
                    ${(parseFloat(item.menuItem.price) * item.quantity).toFixed(2)}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex flex-col items-end justify-between">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-6 h-6"
                    onClick={() => removeItem(item.menuItem.id)}
                    data-testid={`button-remove-${item.menuItem.id}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      className="w-7 h-7"
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                      data-testid={`button-decrease-${item.menuItem.id}`}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="font-semibold min-w-[2ch] text-center" data-testid={`text-quantity-${item.menuItem.id}`}>
                      {item.quantity}
                    </span>
                    <Button
                      size="icon"
                      variant="outline"
                      className="w-7 h-7"
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                      data-testid={`button-increase-${item.menuItem.id}`}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <Card className="p-4">
          <h3 className="font-heading font-bold text-lg mb-4">Order Summary</h3>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold text-lg" data-testid="text-order-total">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-lg bg-accent/10 border border-accent/20">
            <Clock className="w-4 h-4 text-accent-foreground" />
            <span className="text-sm font-medium">
              Ready in {estimatedMinutes}–{estimatedMinutes + 3} minutes
            </span>
          </div>
        </Card>
      </main>

      {/* Checkout Button - Fixed Bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t shadow-2xl">
        <div className="max-w-md mx-auto px-4 py-4">
          <Button 
            size="lg" 
            className="w-full text-lg font-semibold"
            onClick={handlePlaceOrder}
            disabled={createOrderMutation.isPending}
            data-testid="button-place-order"
          >
            {createOrderMutation.isPending ? "Placing Order..." : `Place Order • $${total.toFixed(2)}`}
          </Button>
        </div>
      </div>
    </div>
  );
}
