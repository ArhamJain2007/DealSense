import React from 'react';
import { Ionicons, FontAwesome } from '@expo/vector-icons';

interface IconSymbolProps {
  name: string;
  color?: string;
  size?: number;
}

export function IconSymbol({ name, color, size = 24 }: IconSymbolProps) {
  const lower = name.toLowerCase();
  if (lower.startsWith('house')) {
    return <Ionicons name="home" size={size} color={color} />;
  }
  if (lower.startsWith('paperplane')) {
    return <FontAwesome name="paper-plane" size={size} color={color} />;
  }
  return <Ionicons name="ellipse" size={size} color={color} />;
}
