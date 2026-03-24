import { TooltipProvider as ShadcnTooltipProvider } from '@/components/shadcn-ui/tooltip';

interface TooltipProviderProps {
  children: React.ReactNode;
}

export default function TooltipProvider({ children }: TooltipProviderProps) {
  return <ShadcnTooltipProvider delay={0}>{children}</ShadcnTooltipProvider>;
}
