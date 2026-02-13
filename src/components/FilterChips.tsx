import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {CowStatus} from '../types';
import {colors} from '../theme/colors';
import {spacing, fontSize} from '../theme/spacing';

interface FilterChipsProps {
  selectedStatus?: CowStatus;
  selectedPen?: string;
  pens: string[];
  onStatusChange: (status?: CowStatus) => void;
  onPenChange: (pen?: string) => void;
}

export const FilterChips: React.FC<FilterChipsProps> = ({
  selectedStatus,
  selectedPen,
  pens,
  onStatusChange,
  onPenChange,
}) => {
  const statuses: CowStatus[] = ['Active', 'In Treatment', 'Deceased'];

  return (
    <View style={styles.container}>
      {/* Status section - full-width row, equal chips */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Status</Text>
        <View style={styles.statusRow}>
          {statuses.map(status => (
            <TouchableOpacity
              key={status}
              style={[
                styles.statusChip,
                selectedStatus === status && styles.chipSelected,
              ]}
              onPress={() =>
                onStatusChange(selectedStatus === status ? undefined : status)
              }
              activeOpacity={0.7}>
              <Text
                style={[
                  styles.chipText,
                  selectedStatus === status && styles.chipTextSelected,
                ]}
                numberOfLines={1}>
                {status}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Pen section */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Pen</Text>
        <View style={styles.chipRow}>
          <TouchableOpacity
            style={[
              styles.chip,
              selectedPen === undefined && styles.chipSelected,
            ]}
            onPress={() => onPenChange(undefined)}
            activeOpacity={0.7}>
            <Text
              style={[
                styles.chipText,
                selectedPen === undefined && styles.chipTextSelected,
              ]}>
              All
            </Text>
          </TouchableOpacity>
          {pens.map(pen => (
            <TouchableOpacity
              key={pen}
              style={[styles.chip, selectedPen === pen && styles.chipSelected]}
              onPress={() => onPenChange(selectedPen === pen ? undefined : pen)}
              activeOpacity={0.7}>
              <Text
                style={[
                  styles.chipText,
                  selectedPen === pen && styles.chipTextSelected,
                ]}>
                {pen}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  statusRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statusChip: {
    flex: 1,
    paddingVertical: spacing.sm,
    minHeight: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 36,
    borderRadius: 20,
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    borderWidth: 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  chipText: {
    fontSize: fontSize.sm,
    color: colors.text,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
