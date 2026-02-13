import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Platform} from 'react-native';
import {Cow} from '../types';
import {colors} from '../theme/colors';
import {spacing, fontSize, borderRadius} from '../theme/spacing';

interface CowListItemProps {
  cow: Cow;
  onPress: () => void;
}

export const CowListItem: React.FC<CowListItemProps> = ({cow, onPress}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return colors.active;
      case 'In Treatment':
        return colors.inTreatment;
      case 'Deceased':
        return colors.deceased;
      default:
        return colors.textSecondary;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.earTag}>{cow.earTag}</Text>
          <View
            style={[
              styles.statusBadge,
              {backgroundColor: getStatusColor(cow.status)},
            ]}>
            <Text style={styles.statusText}>{cow.status}</Text>
          </View>
        </View>
        <View style={styles.details}>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Sex:</Text>
            <Text style={styles.value}>{cow.sex}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Pen:</Text>
            <Text style={styles.value}>{cow.pen}</Text>
          </View>
        </View>
        <View style={styles.footer}>
          <Text style={styles.dateLabel}>Last Event:</Text>
          <Text style={styles.date}>{formatDate(cow.lastEventDate)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    marginVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.06,
        shadowRadius: 6,
      },
      android: {elevation: 2},
    }),
  },
  content: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  earTag: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 14,
  },
  statusText: {
    color: colors.surface,
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  details: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
    gap: spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginRight: spacing.xs,
  },
  value: {
    fontSize: fontSize.sm,
    color: colors.text,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.borderLight,
  },
  dateLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginRight: spacing.xs,
  },
  date: {
    fontSize: fontSize.xs,
    color: colors.text,
    fontWeight: '500',
  },
});
