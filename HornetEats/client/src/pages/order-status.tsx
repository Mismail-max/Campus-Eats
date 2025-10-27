import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, CheckCircle2, Clock, Package, MapPin } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import type { Order, Eatery } from "@shared/schema";

interface OrderWithDetails extends Order {
  eatery?: Eatery;
  orderItems?: Array<{
    id: string;
    quantity: number;
    price: string;
    menuItem: {
      id: string;
      name: string;
      imageUrl: string | null;
    };
  }>;
}

export default function OrderStatus() {
  const [, params] = useRoute("/order-status/:id");
  const orderId = params?.id;
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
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
  }, [isAuthenticated, authLoading, toast]);

  const { data: order, isLoading } = useQuery<OrderWithDetails>({
    queryKey: ['/api/orders', orderId],
    enabled: !!orderId,
    refetchInterval: 10000, // Refetch every 10 seconds for status updates
  });

  if (!orderId) {
    return <div>Invalid order</div>;
  }

  const statusSteps = [
    { status: 'received', label: 'Order Received', icon: CheckCircle2, completed: true },
    { status: 'in_progress', label: 'In Progress', icon: Package, completed: order?.status !== 'received' },
    { status: 'ready', label: 'Ready for Pickup', icon: CheckCircle2, completed: order?.status === 'ready' || order?.status === 'completed' },
  ];

  const currentStepIndex = statusSteps.findIndex(step => step.status === order?.status) ?? 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/">
            <Button size="icon" variant="ghost" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="font-heading font-bold text-lg">Order Status</h1>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6 space-y-6">
        {isLoading ? (
          <>
            <Card className="p-6">
              <Skeleton className="h-8 w-32 mb-4" />
              <Skeleton className="h-12 w-full" />
            </Card>
            <Card className="p-6">
              <Skeleton className="h-6 w-full mb-4" />
              <Skeleton className="h-6 w-full mb-4" />
              <Skeleton className="h-6 w-full" />
            </Card>
          </>
        ) : order ? (
          <>
            {/* Order Header */}
            <Card className="p-6">
              <div className="text-center mb-6">
                <h2 className="text-sm text-muted-foreground mb-2">Order ID</h2>
                <p className="font-mono font-bold text-2xl" data-testid="text-order-id">
                  #{order.id.slice(0, 8).toUpperCase()}
                </p>
              </div>

              {/* Status Badge */}
              <div className="flex justify-center mb-4">
                {order.status === 'ready' || order.status === 'completed' ? (
                  <Badge className="px-4 py-2 text-base bg-green-500 hover:bg-green-600">
                    Ready for Pickup!
                  </Badge>
                ) : order.status === 'in_progress' ? (
                  <Badge className="px-4 py-2 text-base bg-yellow-500 hover:bg-yellow-600">
                    Preparing Your Order
                  </Badge>
                ) : (
                  <Badge className="px-4 py-2 text-base" variant="secondary">
                    Order Received
                  </Badge>
                )}
              </div>

              {/* Estimated Time */}
              {order.status !== 'ready' && order.status !== 'completed' && (
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">
                    Ready in approximately {order.estimatedMinutes} minutes
                  </span>
                </div>
              )}
            </Card>

            {/* Progress Timeline */}
            <Card className="p-6">
              <h3 className="font-heading font-bold text-lg mb-6">Order Progress</h3>
              
              <div className="space-y-4">
                {statusSteps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = index === currentStepIndex;
                  const isCompleted = index < currentStepIndex || step.completed;
                  
                  return (
                    <div key={step.status} className="flex items-start gap-4">
                      {/* Progress Line */}
                      <div className="flex flex-col items-center">
                        <div 
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            isCompleted 
                              ? 'bg-primary text-primary-foreground' 
                              : isActive
                              ? 'bg-accent text-accent-foreground animate-pulse'
                              : 'bg-muted text-muted-foreground'
                          }`}
                          data-testid={`status-${step.status}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        {index < statusSteps.length - 1 && (
                          <div className={`w-0.5 h-12 ${
                            isCompleted ? 'bg-primary' : 'bg-border'
                          }`}></div>
                        )}
                      </div>

                      {/* Step Label */}
                      <div className="flex-1 pt-2">
                        <h4 className={`font-semibold ${
                          isCompleted ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {step.label}
                        </h4>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Pickup Location */}
            <Card className="p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Pickup Location</h3>
                  <p className="text-muted-foreground">{order.eatery?.name || 'Campus Eatery'}</p>
                  {order.eatery?.location && (
                    <p className="text-sm text-muted-foreground">{order.eatery.location}</p>
                  )}
                </div>
              </div>
            </Card>

            {/* Order Items */}
            {order.orderItems && order.orderItems.length > 0 && (
              <Card className="p-6">
                <h3 className="font-heading font-bold text-lg mb-4">Order Items</h3>
                <div className="space-y-3">
                  {order.orderItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-md overflow-hidden bg-muted flex-shrink-0">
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
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.menuItem.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-semibold">
                        ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Total */}
            <Card className="p-6">
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl" data-testid="text-order-total">
                  ${parseFloat(order.totalAmount).toFixed(2)}
                </span>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Link href="/" className="flex-1">
                <Button variant="outline" className="w-full" data-testid="button-home">
                  Back to Home
                </Button>
              </Link>
              {order.status === 'ready' || order.status === 'completed' ? (
                <Link href="/" className="flex-1">
                  <Button className="w-full" data-testid="button-new-order">
                    Place New Order
                  </Button>
                </Link>
              ) : null}
            </div>
          </>
        ) : (
          <Card className="p-8 text-center">
            <h3 className="font-heading font-bold text-xl mb-2">Order Not Found</h3>
            <p className="text-muted-foreground mb-6">
              We couldn't find this order. It may have been cancelled or doesn't exist.
            </p>
            <Link href="/">
              <Button>Back to Home</Button>
            </Link>
          </Card>
        )}
      </main>
    </div>
  );
}
