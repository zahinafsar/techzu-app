import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

type BrandProps = {
  size?: 'header' | 'large';
};

export function Brand({ size = 'header' }: BrandProps) {
  const isLarge = size === 'large';

  return (
    <View accessibilityLabel="Techzu" accessible style={styles.brand}>
      <Image
        source={require('../../assets/logo.png')}
        style={isLarge ? styles.largeLogo : styles.headerLogo}
      />
      <Text style={isLarge ? styles.largeName : styles.headerName}>Techzu</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerLogo: {
    width: 38,
    height: 38,
    resizeMode: 'contain',
  },
  largeLogo: {
    width: 64,
    height: 64,
    resizeMode: 'contain',
  },
  headerName: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  largeName: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -1,
  },
});
