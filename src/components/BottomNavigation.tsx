import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, spacing } from '../constants/theme';

export type Tab = 'home' | 'lessons' | 'review' | 'profile';

interface BottomNavigationProps {
  activeTab: Tab;
  onChange: (tab: Tab) => void;
}

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: 'home', label: 'Início', icon: '⌂' },
  { id: 'lessons', label: 'Lições', icon: '▤' },
  { id: 'review', label: 'Revisão', icon: '↻' },
  { id: 'profile', label: 'Perfil', icon: '◎' },
];

export default function BottomNavigation({ activeTab, onChange }: BottomNavigationProps) {
  return (
    <View style={styles.container}>
      {tabs.map(tab => {
        const active = tab.id === activeTab;
        return (
          <Pressable key={tab.id} accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={tab.label}
            onPress={() => onChange(tab.id)} style={styles.tab}>
            <View style={[styles.iconBox, active && styles.activeBox]}>
              <Text style={[styles.icon, active && styles.activeText]}>{tab.icon}</Text>
            </View>
            <Text style={[styles.label, active && styles.activeText]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', backgroundColor: colors.surface,
    borderTopWidth: 1, borderTopColor: colors.border,
    paddingVertical: spacing.sm,
  },
  tab: { flex: 1, alignItems: 'center', minHeight: 48, justifyContent: 'center' },
  iconBox: { borderRadius: 12, paddingHorizontal: 14, paddingVertical: 3 },
  activeBox: { backgroundColor: colors.successLight },
  icon: { fontSize: 25, color: colors.textSecondary },
  label: { fontSize: 11, color: colors.textSecondary, marginTop: 3 },
  activeText: { color: colors.accentDark, fontWeight: 'bold' },
});
