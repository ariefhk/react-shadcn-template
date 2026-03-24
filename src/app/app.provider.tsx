import ReactQueryProvider from '@/components/custom/providers/react-query-provider';
import TooltipProvider from '@/components/custom/providers/tooltip-provider';
import { BrowserRouter } from 'react-router';
import { NuqsAdapter } from 'nuqs/adapters/react';

interface AppProviderProps {
  children: React.ReactNode;
}
export default function AppProvider({ children }: AppProviderProps) {
  return (
    <BrowserRouter>
      <NuqsAdapter>
        <ReactQueryProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </ReactQueryProvider>
      </NuqsAdapter>
    </BrowserRouter>
  );
}
