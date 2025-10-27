import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";

interface WaitTimeBadgeProps {
  waitTime: 'low' | 'medium' | 'high';
  className?: string;
}

export function WaitTimeBadge({ waitTime, className }: WaitTimeBadgeProps) {
  const config = {
    low: {
      label: 'Under 5 min',
      variant: 'default' as const,
      dotColor: 'bg-green-500',
    },
    medium: {
      label: '5-10 min',
      variant: 'secondary' as const,
      dotColor: 'bg-yellow-500',
    },
    high: {
      label: '10+ min',
      variant: 'destructive' as const,
      dotColor: 'bg-red-500',
    },
  };

  const { label, variant, dotColor } = config[waitTime];

  return (
    <Badge variant={variant} className={`gap-1.5 ${className}`} data-testid={`badge-wait-${waitTime}`}>
      <span className={`w-2 h-2 rounded-full ${dotColor}`}></span>
      <Clock className="w-3 h-3" />
      <span className="text-xs font-medium">{label}</span>
    </Badge>
  );
}
