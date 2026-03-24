import { Suspense, type ComponentType } from 'react';
import SuspenseFallback from './suspense-fallback';

type RouteSuspenseProps<P extends object = Record<string, never>> = {
  component: ComponentType<P>;
} & P;

export default function RouteSuspense<P extends object>({
  component: Component,
  ...props
}: RouteSuspenseProps<P>) {
  return (
    <Suspense fallback={<SuspenseFallback />}>
      <Component {...(props as P)} />
    </Suspense>
  );
}
