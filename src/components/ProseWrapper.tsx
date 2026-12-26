'use client';

import React from 'react';
import { useApp } from './AppProvider';

export function ProseWrapper({ children }: { children: React.ReactNode }) {
  const { state } = useApp();
  return <div className={`prose scale-${state.fontScale}`}>{children}</div>;
}
