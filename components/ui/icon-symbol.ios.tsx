import React from 'react';
import { SymbolView } from 'expo-symbols';

interface IconSymbolProps {
  name: string;
  color?: string;
  size?: number;
}

export function IconSymbol({ name, color, size = 24 }: IconSymbolProps) {
  return <SymbolView name={name as any} size={size} tintColor={color} />;
}
