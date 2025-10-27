import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WaitTimeBadge } from "./wait-time-badge";
import { MapPin } from "lucide-react";
import { Link } from "wouter";
import type { Eatery } from "@shared/schema";

interface EateryCardProps {
  eatery: Eatery;
}

export function EateryCard({ eatery }: EateryCardProps) {
  return (
    <Link href={`/eatery/${eatery.id}`}>
      <Card 
        className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer group h-48 relative"
        data-testid={`card-eatery-${eatery.id}`}
      >
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0">
          {eatery.imageUrl ? (
            <img 
              src={eatery.imageUrl} 
              alt={eatery.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20"></div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col p-4">
          {/* Top Row: Logo and Status */}
          <div className="flex items-start justify-between mb-auto">
            {eatery.logoUrl ? (
              <div className="w-12 h-12 rounded-full bg-white shadow-lg overflow-hidden flex-shrink-0">
                <img 
                  src={eatery.logoUrl} 
                  alt={`${eatery.name} logo`}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-heading font-bold text-sm">
                  {eatery.name.charAt(0)}
                </span>
              </div>
            )}
            
            {eatery.isOpen ? (
              <WaitTimeBadge waitTime={eatery.waitTime as 'low' | 'medium' | 'high'} />
            ) : (
              <Badge variant="secondary" className="backdrop-blur-sm bg-black/50 text-white border-white/20">
                Closed
              </Badge>
            )}
          </div>

          {/* Bottom Info */}
          <div className="space-y-2">
            <h3 className="font-heading font-bold text-xl text-white leading-tight">
              {eatery.name}
            </h3>
            
            {eatery.location && (
              <div className="flex items-center gap-1.5 text-white/90">
                <MapPin className="w-3.5 h-3.5" />
                <span className="text-sm">{eatery.location}</span>
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              {eatery.openHours && (
                <span className="text-xs text-white/80">{eatery.openHours}</span>
              )}
              
              <Button 
                size="sm"
                variant="secondary"
                className="ml-auto backdrop-blur-sm"
                data-testid={`button-order-${eatery.id}`}
                disabled={!eatery.isOpen}
              >
                {eatery.isOpen ? 'Order Now' : 'Closed'}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
