
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import {
  colors,
  spacing,
  typography,
} from '../constants/theme';

interface HeaderProps {
  label?: string;
}

export default function Header({
  label = 'LESSON 01',
}: HeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        RIAN.
      </Text>

      <Text style={styles.label}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },

  logo: {
    fontSize: typography.title,
    fontWeight: '900',
    color: colors.primary,
  },

  label: {
    color: colors.accentDark,
    fontSize: typography.caption,
    fontWeight: 'bold',
  },
});
