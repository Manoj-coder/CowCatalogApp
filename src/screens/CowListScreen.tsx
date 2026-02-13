import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  Platform,
  StatusBar,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {Cow, CowStatus, CowFilters} from '../types';
import {
  getAllCows,
  getAllPens,
  saveFilters,
  getFilters,
  initializeSampleData,
} from '../storage/cowStorage';
import {CowListItem} from '../components/CowListItem';
import {SearchBar} from '../components/SearchBar';
import {FilterChips} from '../components/FilterChips';
import {colors} from '../theme/colors';
import {spacing, fontSize} from '../theme/spacing';

interface CowListScreenProps {
  navigation: any;
}

export const CowListScreen: React.FC<CowListScreenProps> = ({navigation}) => {
  const [cows, setCows] = useState<Cow[]>([]);
  const [filteredCows, setFilteredCows] = useState<Cow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<CowFilters>({
    searchQuery: '',
    status: undefined,
    pen: undefined,
  });
  const [pens, setPens] = useState<string[]>([]);

  // Initialize data and load cows
  useEffect(() => {
    const initialize = async () => {
      await initializeSampleData();
      await loadCows();
      await loadSavedFilters();
    };
    initialize();
  }, []);

  // Reload when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadCows();
    }, []),
  );

  const loadCows = async () => {
    try {
      setLoading(true);
      const allCows = await getAllCows();
      const allPens = await getAllPens();
      setCows(allCows);
      setPens(allPens);
      applyFilters(allCows, filters);
    } catch (error) {
      console.error('Error loading cows:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSavedFilters = async () => {
    try {
      const savedFilters = await getFilters();
      setFilters({
        searchQuery: savedFilters.searchQuery || '',
        status: savedFilters.status as CowStatus | undefined,
        pen: savedFilters.pen,
      });
    } catch (error) {
      console.error('Error loading filters:', error);
    }
  };

  const applyFilters = (cowsToFilter: Cow[], currentFilters: CowFilters) => {
    let filtered = [...cowsToFilter];

    // Search filter
    if (currentFilters.searchQuery.trim()) {
      const query = currentFilters.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(cow =>
        cow.earTag.toLowerCase().includes(query),
      );
    }

    // Status filter
    if (currentFilters.status) {
      filtered = filtered.filter(cow => cow.status === currentFilters.status);
    }

    // Pen filter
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

  const handleCowPress = (cow: Cow) => {
    navigation.navigate('CowDetail', {cowId: cow.id});
  };

  const handleAddPress = () => {
    navigation.navigate('AddCow');
  };

  const topInset = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 28) + spacing.sm : 0;

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.loadingContainer, topInset > 0 && {paddingTop: topInset}]}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, topInset > 0 && {paddingTop: topInset}]}>
        <Text style={styles.title}>Cow Catalog</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddPress}
          activeOpacity={0.7}>
          <Text style={styles.addButtonText}>+ Add Cow</Text>
        </TouchableOpacity>
      </View>

      <SearchBar value={filters.searchQuery} onChangeText={handleSearchChange} />
      <FilterChips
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
          <CowListItem cow={item} onPress={() => handleCowPress(item)} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No cows found</Text>
            <Text style={styles.emptyText}>
              Try adjusting your filters or add a new cow to get started.
            </Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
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
  title: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 24,
    minHeight: 40,
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {elevation: 2},
    }),
  },
  addButtonText: {
    color: colors.surface,
    fontSize: fontSize.md,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  emptyContainer: {
    padding: spacing.xxl,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  emptyText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
