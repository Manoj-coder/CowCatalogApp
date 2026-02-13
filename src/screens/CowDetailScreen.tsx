import React, {useState, useCallback} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Platform,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import type {StackScreenProps} from '@react-navigation/stack';
import type {RootStackParamList} from '../types';
import {Cow, Event} from '../types';
import {getCowById, getCowEvents} from '../storage/cowStorage';
import {ScreenHeader} from '../components/molecules/ScreenHeader';
import {CowDetailCard, EventTimeline} from '../components/organisms';
import {Card, AppText} from '../components/atoms';
import {colors, spacing, layout, ANDROID_TOP_INSET} from '../theme';

type Props = StackScreenProps<RootStackParamList, 'CowDetail'>;

export const CowDetailScreen: React.FC<Props> = ({route, navigation}) => {
  const {cowId} = route.params;
  const [cow, setCow] = useState<Cow | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadCowData();
    }, [cowId]),
  );

  const loadCowData = async () => {
    try {
      setLoading(true);
      const [cowData, cowEvents] = await Promise.all([
        getCowById(cowId),
        getCowEvents(cowId),
      ]);
      setCow(cowData);
      setEvents(cowEvents);
    } catch (error) {
      console.error('Error loading cow data:', error);
    } finally {
      setLoading(false);
    }
  };

  const dailyWeightGain = ((): number | null => {
    if (!cow?.weight || events.length < 2) return null;
    const weightEvents = events
      .filter(e => e.type === 'Weight Check' && e.weight != null)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    if (weightEvents.length < 2) return null;
    const latest = weightEvents[weightEvents.length - 1];
    const previous = weightEvents[weightEvents.length - 2];
    if (latest.weight == null || previous.weight == null) return null;
    const daysDiff =
      (new Date(latest.date).getTime() - new Date(previous.date).getTime()) /
      (1000 * 60 * 60 * 24);
    if (daysDiff === 0) return null;
    return (latest.weight - previous.weight) / daysDiff;
  })();

  const useTopInset = Platform.OS === 'android';

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[layout.centerContent, styles.container, useTopInset && styles.containerWithTopInset]}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (!cow) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[layout.centerContent, styles.container, useTopInset && styles.containerWithTopInset]}>
          <AppText variant="lg" color="error">
            Cow not found
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  const infoRows: Array<{label: string; value: string | number; valueColor?: 'default' | 'secondary' | 'success' | 'error'}> = [
    {label: 'Ear Tag:', value: cow.earTag},
    {label: 'Sex:', value: cow.sex},
    {label: 'Pen:', value: cow.pen},
  ];
  if (cow.weight != null) {
    infoRows.push({label: 'Current Weight:', value: `${cow.weight} kg`});
  }
  if (dailyWeightGain !== null) {
    const valueColor = dailyWeightGain >= 0 ? 'success' : 'error';
    const value = `${dailyWeightGain >= 0 ? '+' : ''}${dailyWeightGain.toFixed(2)} kg/day`;
    infoRows.push({label: 'Daily Weight Gain:', value, valueColor});
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Cow Details"
        leftAction="back"
        onLeftPress={() => navigation.goBack()}
        leftLabel="Back"
        useTopInset={useTopInset}
      />
      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        <CowDetailCard
          title="Basic Information"
          status={cow.status}
          rows={infoRows}
        />
        <Card>
          <AppText variant="lg" style={styles.timelineTitle}>
            Recent Events
          </AppText>
          <EventTimeline events={events} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  containerWithTopInset: {
    paddingTop: ANDROID_TOP_INSET,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  timelineTitle: {
    marginBottom: spacing.sm,
  },
});
