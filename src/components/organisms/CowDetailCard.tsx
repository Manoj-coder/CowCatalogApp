import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Card, Badge, AppText} from '../atoms';
import {InfoRow} from '../molecules/InfoRow';
import type {CowStatus} from '../../types';
import {spacing} from '../../theme';

interface CowDetailCardProps {
  title: string;
  status?: string;
  rows: Array<{
    label: string;
    value: string | number;
    valueColor?: 'default' | 'secondary' | 'success' | 'error';
  }>;
}

export const CowDetailCard: React.FC<CowDetailCardProps> = ({
  title,
  status,
  rows,
}) => {
  return (
    <Card>
      <View style={styles.header}>
        <AppText variant="lg">{title}</AppText>
        {status != null && status !== '' && (
          <Badge label={status} status={status as CowStatus} />
        )}
      </View>
      {rows.map(({label, value, valueColor}, index) => (
        <InfoRow key={index} label={label} value={value} valueColor={valueColor} />
      ))}
    </Card>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
});
