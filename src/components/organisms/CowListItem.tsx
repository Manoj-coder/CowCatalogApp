import React from 'react';
import {View, TouchableOpacity, StyleSheet, Platform} from 'react-native';
import {Cow} from '../../types';
import {Card, Badge, AppText} from '../atoms';
import {colors, spacing} from '../../theme';

interface CowListItemProps {
  cow: Cow;
  onPress: () => void;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const CowListItem: React.FC<CowListItemProps> = ({cow, onPress}) => {
  return (
    <TouchableOpacity
      style={styles.wrapper}
      onPress={onPress}
      activeOpacity={0.7}>
      <Card noPadding>
        <View style={styles.content}>
          <View style={styles.header}>
            <AppText variant="lg" numberOfLines={1}>
              {cow.earTag}
            </AppText>
            <Badge label={cow.status} status={cow.status} />
          </View>
          <View style={styles.details}>
            <AppText variant="sm" color="secondary">
              Sex:{' '}
            </AppText>
            <AppText variant="sm">{cow.sex}</AppText>
            <AppText variant="sm" color="secondary" style={styles.penLabel}>
              Pen:{' '}
            </AppText>
            <AppText variant="sm">{cow.pen}</AppText>
          </View>
          <View style={styles.footer}>
            <AppText variant="xs" color="secondary">
              Last Event:{' '}
            </AppText>
            <AppText variant="xs">{formatDate(cow.lastEventDate)}</AppText>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: spacing.sm,
    borderRadius: 12,
    backgroundColor: colors.surface,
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
  details: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
    gap: spacing.lg,
    flexWrap: 'wrap',
  },
  penLabel: {
    marginLeft: spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.borderLight,
    gap: spacing.xs,
  },
});
