import React from 'react';
import {View, StyleSheet} from 'react-native';
import {AppText} from '../atoms';
import {Chip} from './Chip';
import type {ChipSelectedVariant} from './Chip';
import {spacing} from '../../theme';

type Option<T> = T;

interface RadioChipsProps<T extends string> {
  label: string;
  options: Option<T>[];
  value: T | '';
  onChange: (value: T) => void;
  getLabel?: (option: T) => string;
  getSelectedVariant?: (option: T) => ChipSelectedVariant;
}

export function RadioChips<T extends string>({
  label,
  options,
  value,
  onChange,
  getLabel = (o: T) => o,
  getSelectedVariant,
}: RadioChipsProps<T>): React.ReactElement {
  return (
    <View style={styles.field}>
      <AppText variant="mdSemibold" color="default" style={styles.label}>
        {label} <AppText variant="mdSemibold" color="error">*</AppText>
      </AppText>
      <View style={styles.row}>
        {options.map(option => {
          const isSelected = value === option;
          return (
            <Chip
              key={option}
              label={getLabel(option)}
              selected={isSelected}
              onPress={() => onChange(option)}
              flex={options.length <= 3}
              selectedVariant={getSelectedVariant?.(option) ?? 'primary'}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: spacing.lg,
  },
  label: {
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
});
