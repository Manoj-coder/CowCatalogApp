import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
  StatusBar,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {Cow, Event} from '../types';
import {getCowById, getCowEvents} from '../storage/cowStorage';
import {colors} from '../theme/colors';
import {spacing, fontSize, borderRadius} from '../theme/spacing';

interface CowDetailScreenProps {
  route: {params: {cowId: string}};
  navigation: any;
}

export const CowDetailScreen: React.FC<CowDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const {cowId} = route.params;
  const [cow, setCow] = useState<Cow | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      loadCowData();
    }, [cowId]),
  );

  const loadCowData = async () => {
    try {
      setLoading(true);
      const cowData = await getCowById(cowId);
      const cowEvents = await getCowEvents(cowId);
      setCow(cowData);
      setEvents(cowEvents);
    } catch (error) {
      console.error('Error loading cow data:', error);
    } finally {
      setLoading(false);
    }
  };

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
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const calculateDailyWeightGain = (): number | null => {
    if (!cow?.weight || events.length < 2) {
      return null;
    }

    const weightEvents = events
      .filter(e => e.type === 'Weight Check' && e.weight)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (weightEvents.length < 2) {
      return null;
    }

    const latest = weightEvents[weightEvents.length - 1];
    const previous = weightEvents[weightEvents.length - 2];

    if (!latest.weight || !previous.weight) {
      return null;
    }

    const daysDiff =
      (new Date(latest.date).getTime() - new Date(previous.date).getTime()) /
      (1000 * 60 * 60 * 24);

    if (daysDiff === 0) {
      return null;
    }

    const weightDiff = latest.weight - previous.weight;
    return weightDiff / daysDiff;
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'Weight Check':
        return '⚖️';
      case 'Treatment':
        return '💉';
      case 'Moved':
        return '🚚';
      case 'Death':
        return '💀';
      default:
        return '📋';
    }
  };

  const topInset = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 28) + spacing.sm : 0;
  const headerStyle = topInset > 0 ? [styles.header, {paddingTop: topInset}] : styles.header;

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.loadingContainer, topInset > 0 && {paddingTop: topInset}]}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (!cow) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.loadingContainer, topInset > 0 && {paddingTop: topInset}]}>
          <Text style={styles.errorText}>Cow not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const dailyWeightGain = calculateDailyWeightGain();

  return (
    <SafeAreaView style={styles.container}>
      <View style={headerStyle}>
        <TouchableOpacity
          style={styles.backButtonTouchable}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}>
          <Text style={styles.backArrow}>‹</Text>
          <Text style={styles.backLabel}>Back</Text>
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            Cow Details
          </Text>
        </View>
        <View style={styles.headerButton} />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        {/* Basic Information Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Basic Information</Text>
            <View
              style={[
                styles.statusBadge,
                {backgroundColor: getStatusColor(cow.status)},
              ]}>
              <Text style={styles.statusText}>{cow.status}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Ear Tag:</Text>
            <Text style={styles.infoValue}>{cow.earTag}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Sex:</Text>
            <Text style={styles.infoValue}>{cow.sex}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Pen:</Text>
            <Text style={styles.infoValue}>{cow.pen}</Text>
          </View>

          {cow.weight && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Current Weight:</Text>
              <Text style={styles.infoValue}>{cow.weight} kg</Text>
            </View>
          )}

          {dailyWeightGain !== null && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Daily Weight Gain:</Text>
              <Text
                style={[
                  styles.infoValue,
                  dailyWeightGain >= 0 ? styles.positiveGain : styles.negativeGain,
                ]}>
                {dailyWeightGain > 0 ? '+' : ''}
                {dailyWeightGain.toFixed(2)} kg/day
              </Text>
            </View>
          )}
        </View>

        {/* Timeline Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recent Events</Text>
          {events.length === 0 ? (
            <View style={styles.emptyTimeline}>
              <Text style={styles.emptyText}>No events recorded yet.</Text>
              <Text style={styles.emptySubtext}>Events will appear here when added.</Text>
            </View>
          ) : (
            <View style={styles.timeline}>
              {events.map((event, index) => (
                <View key={event.id} style={styles.timelineItem}>
                  <View style={styles.timelineIcon}>
                    <Text style={styles.iconText}>{getEventIcon(event.type)}</Text>
                  </View>
                  <View style={styles.timelineContent}>
                    <View style={styles.timelineHeader}>
                      <Text style={styles.eventType}>{event.type}</Text>
                      <Text style={styles.eventDate}>{formatDate(event.date)}</Text>
                    </View>
                    <Text style={styles.eventDescription}>{event.description}</Text>
                    {event.weight && (
                      <Text style={styles.eventDetail}>Weight: {event.weight} kg</Text>
                    )}
                    {event.type === 'Moved' && event.previousPen && event.newPen && (
                      <Text style={styles.eventDetail}>
                        Moved from {event.previousPen} to {event.newPen}
                      </Text>
                    )}
                  </View>
                  {index < events.length - 1 && <View style={styles.timelineLine} />}
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.md,
    minHeight: 56,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.06,
        shadowRadius: 2,
      },
      android: {elevation: 2},
    }),
  },
  headerButton: {
    minWidth: 72,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 72,
    minHeight: 44,
    paddingLeft: spacing.xs,
  },
  backArrow: {
    fontSize: 28,
    color: colors.primary,
    fontWeight: '300',
    marginRight: 2,
    lineHeight: 32,
  },
  backLabel: {
    fontSize: fontSize.md,
    color: colors.primary,
    fontWeight: '600',
  },
  titleContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {elevation: 3},
    }),
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  cardTitle: {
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
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  infoLabel: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '500',
  },
  positiveGain: {
    color: colors.success,
  },
  negativeGain: {
    color: colors.error,
  },
  timeline: {
    marginTop: spacing.sm,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    position: 'relative',
  },
  timelineIcon: {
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
  timelineContent: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  eventType: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  eventDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  eventDescription: {
    fontSize: fontSize.sm,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  eventDetail: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  timelineLine: {
    position: 'absolute',
    left: 20,
    top: 40,
    width: 2,
    height: '100%',
    backgroundColor: colors.borderLight,
  },
  emptyTimeline: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  emptySubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  errorText: {
    fontSize: fontSize.lg,
    color: colors.error,
  },
});
