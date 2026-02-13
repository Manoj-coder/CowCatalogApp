import React from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import {AppText} from './Text';
import {colors, spacing} from '../../theme';

export type BadgeStatus = 'Active' | 'In Treatment' | 'Deceased';

interface BadgeProps {
  label: string;
  status: BadgeStatus;
  style?: ViewStyle;
}

const STATUS_STYLE_MAP: Record<BadgeStatus, keyof typeof styles> = {
  Active: 'badgeActive',
  'In Treatment': 'badgeInTreatment',
  Deceased: 'badgeDeceased',
};

export const Badge: React.FC<BadgeProps> = ({label, status, style}) => {
  const statusStyle = STATUS_STYLE_MAP[status] || 'badgeDefault';
  return (
    <View style={[styles.badge, styles[statusStyle], style]}>
      <AppText variant="xs" color="inverse" numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 14,
  },
  badgeActive: {
    backgroundColor: colors.active,
  },
  badgeInTreatment: {
    backgroundColor: colors.inTreatment,
  },
  badgeDeceased: {
    backgroundColor: colors.deceased,
  },
  badgeDefault: {
    backgroundColor: colors.textSecondary,
  },
});
