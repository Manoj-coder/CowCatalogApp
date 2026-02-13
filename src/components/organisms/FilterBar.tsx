import React from 'react';
import {View, StyleSheet, Platform} from 'react-native';
import {CowStatus} from '../../types';
import {SearchInput} from '../molecules/SearchInput';
import {SectionLabel} from '../molecules/SectionLabel';
import {Chip} from '../molecules/Chip';
import type {ChipSelectedVariant} from '../molecules/Chip';
import {colors, spacing} from '../../theme';

interface FilterBarProps {
  searchValue: string;
  onSearchChange: (text: string) => void;
  selectedStatus?: CowStatus;
  selectedPen?: string;
  pens: string[];
  onStatusChange: (status?: CowStatus) => void;
  onPenChange: (pen?: string) => void;
}

const STATUSES: CowStatus[] = ['Active', 'In Treatment', 'Deceased'];

function statusToVariant(s: CowStatus): ChipSelectedVariant {
  return s === 'Active' ? 'active' : s === 'In Treatment' ? 'inTreatment' : 'deceased';
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchValue,
  onSearchChange,
  selectedStatus,
  selectedPen,
  pens,
  onStatusChange,
  onPenChange,
}) => {
  return (
    <View style={styles.container}>
      <SearchInput
        value={searchValue}
        onChangeText={onSearchChange}
        placeholder="Search by tag number..."
      />
      <View style={styles.filterCard}>
        <View style={styles.section}>
          <SectionLabel label="Status" />
          <View style={styles.statusRow}>
          {STATUSES.map(status => (
            <Chip
              key={status}
              label={status}
              selected={selectedStatus === status}
              onPress={() => onStatusChange(selectedStatus === status ? undefined : status)}
              flex
              selectedVariant={statusToVariant(status)}
            />
          ))}
          </View>
        </View>
        <View style={styles.section}>
          <SectionLabel label="Pen" />
          <View style={styles.chipRow}>
            <Chip
              label="All"
              selected={selectedPen === undefined}
              onPress={() => onPenChange(undefined)}
            />
            {pens.map(pen => (
              <Chip
                key={pen}
                label={pen}
                selected={selectedPen === pen}
                onPress={() => onPenChange(selectedPen === pen ? undefined : pen)}
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
    paddingHorizontal: 0,
  },
  filterCard: {
    marginHorizontal: spacing.md,
    marginTop: spacing.xs,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {elevation: 2},
    }),
  },
  section: {
    marginBottom: spacing.md,
  },
  statusRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
});
