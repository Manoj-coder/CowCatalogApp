import React from 'react';
import {View, StyleSheet} from 'react-native';
import {AppText} from '../atoms';
import {colors, spacing} from '../../theme';

interface InfoRowProps {
  label: string;
  value: string | number;
  valueColor?: 'default' | 'secondary' | 'success' | 'error';
}

export const InfoRow: React.FC<InfoRowProps> = ({
  label,
  value,
  valueColor = 'default',
}) => {
  return (
    <View style={styles.row}>
      <AppText variant="md" color="secondary">
        {label}
      </AppText>
      <AppText variant="md" color={valueColor} numberOfLines={1}>
        {String(value)}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
});
