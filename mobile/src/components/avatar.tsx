import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

type AvatarProps = {
  name: string;
  size?: number;
};

export function Avatar({ name, size = 44 }: AvatarProps) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.initial, { fontSize: size * 0.38 }]}>{name.charAt(0).toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#cce9fb',
    borderWidth: 1,
    backgroundColor: colors.primarySoft,
  },
  initial: {
    color: colors.primaryPressed,
    fontWeight: '800',
  },
});
