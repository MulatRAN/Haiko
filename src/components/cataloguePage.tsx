import type { ReactNode } from "react";
import { HaikoButton, HaikoScreen } from '@/components/ui/haiko-ui';

export function CataloguePage({ children }: { children: ReactNode }) {
  return <HaikoScreen contentStyle={{ gap: 16 }}>{children}</HaikoScreen>;
}

export function CatalogueAction({
  label,
  onPress,
  disabled = false,
  variant = 'outline',
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'outline' | 'success' | 'ghost';
}) {
  return (
    <HaikoButton label={label} onPress={onPress} disabled={disabled} variant={variant} />
  );
}
