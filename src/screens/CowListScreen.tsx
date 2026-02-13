import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
  Platform,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import type {StackScreenProps} from '@react-navigation/stack';
import type {RootStackParamList} from '../types';
import {Cow, CowStatus, CowFilters} from '../types';
import {
  getAllCows,
  getAllPens,
  saveFilters,
  getFilters,
  initializeSampleData,
} from '../storage/cowStorage';
import {CowListItem, FilterBar} from '../components/organisms';
import {ScreenHeader} from '../components/molecules/ScreenHeader';
import {AppText} from '../components/atoms';
import {colors, spacing, layout, ANDROID_TOP_INSET} from '../theme';

type Props = StackScreenProps<RootStackParamList, 'CowList'>;

export const CowListScreen: React.FC<Props> = ({navigation}) => {
  const [cows, setCows] = useState<Cow[]>([]);
  const [filteredCows, setFilteredCows] = useState<Cow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<CowFilters>({
    searchQuery: '',
    status: undefined,
    pen: undefined,
  });
  const [pens, setPens] = useState<string[]>([]);

  useEffect(() => {
    const initialize = async () => {
      await initializeSampleData();
      const saved = await getFilters();
      const loadedFilters: CowFilters = {
        searchQuery: saved.searchQuery ?? '',
        status: saved.status as CowStatus | undefined,
        pen: saved.pen,
      };
      setFilters(loadedFilters);
      setLoading(true);
      try {
        const [allCows, allPens] = await Promise.all([getAllCows(), getAllPens()]);
        setCows(allCows);
        setPens(allPens);
        applyFilters(allCows, loadedFilters);
      } catch (error) {
        console.error('Error loading cows:', error);
      } finally {
        setLoading(false);
      }
    };
    initialize();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadCows();
    }, []),
  );

  const loadCows = async () => {
    try {
      setLoading(true);
      const [allCows, allPens] = await Promise.all([getAllCows(), getAllPens()]);
      setCows(allCows);
      setPens(allPens);
      applyFilters(allCows, filters);
    } catch (error) {
      console.error('Error loading cows:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = (cowsToFilter: Cow[], currentFilters: CowFilters) => {
    let filtered = [...cowsToFilter];
    if (currentFilters.searchQuery.trim()) {
      const query = currentFilters.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(cow => cow.earTag.toLowerCase().includes(query));
    }
    if (currentFilters.status) {
      filtered = filtered.filter(cow => cow.status === currentFilters.status);
    }
    if (currentFilters.pen) {
      filtered = filtered.filter(cow => cow.pen === currentFilters.pen);
    }
    setFilteredCows(filtered);
  };

  const handleSearchChange = (searchQuery: string) => {
    const newFilters = {...filters, searchQuery};
    setFilters(newFilters);
    applyFilters(cows, newFilters);
    saveFilters(newFilters);
  };

  const handleStatusChange = (status?: CowStatus) => {
    const newFilters = {...filters, status};
    setFilters(newFilters);
    applyFilters(cows, newFilters);
    saveFilters(newFilters);
  };

  const handlePenChange = (pen?: string) => {
    const newFilters = {...filters, pen};
    setFilters(newFilters);
    applyFilters(cows, newFilters);
    saveFilters(newFilters);
  };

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

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Cow Catalog"
        leftAction="none"
        rightAction="button"
        onRightPress={() => navigation.navigate('AddCow')}
        rightLabel="+ Add Cow"
        useTopInset={useTopInset}
      />
      <FilterBar
        searchValue={filters.searchQuery}
        onSearchChange={handleSearchChange}
        selectedStatus={filters.status}
        selectedPen={filters.pen}
        pens={pens}
        onStatusChange={handleStatusChange}
        onPenChange={handlePenChange}
      />
      <FlatList
        data={filteredCows}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <CowListItem
            cow={item}
            onPress={() => navigation.navigate('CowDetail', {cowId: item.id})}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.empty}>
            <AppText variant="lg" style={styles.emptyTitle}>
              No cows found
            </AppText>
            <AppText variant="md" color="secondary" style={styles.emptySubtext}>
              Try adjusting your filters or add a new cow to get started.
            </AppText>
          </View>
        }
      />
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
  listContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  empty: {
    padding: spacing.xxl,
    alignItems: 'center',
  },
  emptyTitle: {
    marginBottom: spacing.xs,
  },
  emptySubtext: {
    textAlign: 'center',
  },
});
