import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

type IconButtonProps = {
  icon: LucideIcon;
  label: string;
  count?: number;
  active?: boolean;
  activeColor?: string;
  onPress: () => void;
};

export function IconButton({
  icon: Icon,
  label,
  count,
  active = false,
  activeColor = colors.primary,
  onPress,
}: IconButtonProps) {
  const color = active ? activeColor : colors.muted;

  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <View style={styles.iconArea}>
        <Icon color={color} fill={active ? color : 'none'} size={19} strokeWidth={2} />
      </View>
      {count !== undefined ? <Text style={[styles.count, { color }]}>{count}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 40,
    minWidth: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    borderRadius: 20,
    paddingHorizontal: 2,
  },
  pressed: {
    opacity: 0.65,
  },
  iconArea: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  count: {
    fontSize: 14,
    fontWeight: '500',
  },
});
