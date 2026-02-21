import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable } from 'react-native';

export function HapticTab(props: BottomTabBarButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={props.accessibilityState}
      onPress={(e) => {
        Haptics.selectionAsync();
        props.onPress?.(e);
      }}
      onLongPress={props.onLongPress}
      testID={props.testID}
      style={props.style as any}
    >
      {props.children}
    </Pressable>
  );
}
