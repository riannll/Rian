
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
  radius,
} from '../constants/theme';

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
}

export default function ProgressBar({
  current,
  total,
  label = 'PROGRESSO',
}: ProgressBarProps) {

  const percentage = total > 0
    ? Math.min(100, Math.max(0, (current / total) * 100))
    : 0;

  return (
    <View style={styles.container}>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${percentage}%` },
          ]}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.label}>
          {label} {current} DE {total}
        </Text>

        <Text style={styles.percentage}>
          {Math.round(percentage)}%
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },

  track: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: radius.full,
    overflow: 'hidden',
  },

  fill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: radius.full,
  },

  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
  },

  label: {
    fontSize: typography.caption,
    fontWeight: 'bold',
    color: colors.textSecondary,
  },

  percentage: {
    fontSize: typography.caption,
    fontWeight: 'bold',
    color: colors.accentDark,
  },
});
