import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type TabOption<T extends string> = {
  value: T;
  label: string;
};

type TabsProps<T extends string> = {
  value: T;
  options: TabOption<T>[];
  onValueChange: (value: T) => void;
  children: ReactNode;
};

export function Tabs<T extends string>({ value, options, onValueChange, children }: TabsProps<T>) {
  return (
    <div className="tabs">
      <div className="tabs-list" role="tablist">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={value === option.value}
            className={cn('tabs-trigger', value === option.value && 'tabs-trigger-active')}
            onClick={() => onValueChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}

type TabsContentProps<T extends string> = {
  activeValue: T;
  value: T;
  children: ReactNode;
};

export function TabsContent<T extends string>({ activeValue, value, children }: TabsContentProps<T>) {
  if (activeValue !== value) {
    return null;
  }

  return <div className="tabs-content">{children}</div>;
}
