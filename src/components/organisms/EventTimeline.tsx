import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Event} from '../../types';
import {AppText} from '../atoms';
import {colors, spacing, fontSize} from '../../theme';

const EVENT_ICONS: Record<string, string> = {
  'Weight Check': '⚖️',
  Treatment: '💉',
  Moved: '🚚',
  Death: '💀',
};

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

interface EventTimelineProps {
  events: Event[];
  emptyMessage?: string;
  emptySubtext?: string;
}

export const EventTimeline: React.FC<EventTimelineProps> = ({
  events,
  emptyMessage = 'No events recorded yet.',
  emptySubtext = 'Events will appear here when added.',
}) => {
  if (events.length === 0) {
    return (
      <View style={styles.empty}>
        <AppText variant="md" color="secondary" style={styles.emptyText}>
          {emptyMessage}
        </AppText>
        <AppText variant="sm" color="secondary">
          {emptySubtext}
        </AppText>
      </View>
    );
  }

  return (
    <View style={styles.timeline}>
      {events.map((event, index) => (
        <View key={event.id} style={styles.item}>
          <View style={styles.iconBox}>
            <AppText variant="lg" style={styles.iconText}>
              {EVENT_ICONS[event.type] ?? '📋'}
            </AppText>
          </View>
          <View style={styles.content}>
            <View style={styles.itemHeader}>
              <AppText variant="mdSemibold">{event.type}</AppText>
              <AppText variant="sm" color="secondary">
                {formatDate(event.date)}
              </AppText>
            </View>
            <AppText variant="sm" style={styles.description}>
              {event.description}
            </AppText>
            {event.weight != null && (
              <AppText variant="xs" color="secondary" style={styles.detail}>
                Weight: {event.weight} kg
              </AppText>
            )}
            {event.type === 'Moved' && event.previousPen != null && event.newPen != null && (
              <AppText variant="xs" color="secondary" style={styles.detail}>
                Moved from {event.previousPen} to {event.newPen}
              </AppText>
            )}
          </View>
          {index < events.length - 1 && <View style={styles.line} />}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  timeline: {
    marginTop: spacing.sm,
  },
  item: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    position: 'relative',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  iconText: {
    fontSize: fontSize.lg,
  },
  content: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  description: {
    marginBottom: spacing.xs,
  },
  detail: {
    fontStyle: 'italic',
  },
  line: {
    position: 'absolute',
    left: 20,
    top: 40,
    width: 2,
    height: '100%',
    backgroundColor: colors.borderLight,
  },
  empty: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    marginBottom: spacing.xs,
  },
});
