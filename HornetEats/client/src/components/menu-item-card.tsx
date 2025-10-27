import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import type { MenuItem } from "@shared/schema";

interface MenuItemCardProps {
  item: MenuItem;
  onAdd: () => void;
}

export function MenuItemCard({ item, onAdd }: MenuItemCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col h-full hover-elevate" data-testid={`card-menu-item-${item.id}`}>
      {/* Item Image */}
      <div className="relative aspect-square bg-muted overflow-hidden">
        {item.imageUrl ? (
          <img 
            src={item.imageUrl} 
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
            <span className="text-4xl font-heading font-bold text-muted-foreground/20">
              {item.name.charAt(0)}
            </span>
          </div>
        )}
        
        {/* Add Button - Overlapping */}
        <Button
          size="icon"
          variant="default"
          className="absolute bottom-2 right-2 rounded-full w-8 h-8 shadow-lg"
          onClick={(e) => {
            e.stopPropagation();
            onAdd();
          }}
          disabled={!item.isAvailable}
          data-testid={`button-add-${item.id}`}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Item Details */}
      <div className="p-3 flex flex-col flex-1">
        <h3 className="font-semibold text-sm leading-tight line-clamp-2 mb-1" data-testid={`text-item-name-${item.id}`}>
          {item.name}
        </h3>
        
        {item.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
            {item.description}
          </p>
        )}
        
        <div className="mt-auto pt-2">
          <span className="font-bold text-base" data-testid={`text-price-${item.id}`}>
            ${parseFloat(item.price).toFixed(2)}
          </span>
        </div>
        
        {!item.isAvailable && (
          <span className="text-xs text-destructive mt-1">Unavailable</span>
        )}
      </div>
    </Card>
  );
}
