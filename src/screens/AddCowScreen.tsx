import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  Platform,
  StatusBar,
} from 'react-native';
import {Cow, CowSex, CowStatus} from '../types';
import {saveCow, earTagExists} from '../storage/cowStorage';
import {colors} from '../theme/colors';
import {spacing, fontSize, borderRadius} from '../theme/spacing';

interface AddCowScreenProps {
  navigation: any;
}

export const AddCowScreen: React.FC<AddCowScreenProps> = ({navigation}) => {
  const [earTag, setEarTag] = useState('');
  const [sex, setSex] = useState<CowSex | ''>('');
  const [pen, setPen] = useState('');
  const [status, setStatus] = useState<CowStatus>('Active');
  const [weight, setWeight] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = async (): Promise<boolean> => {
    const newErrors: Record<string, string> = {};

    // Ear tag validation
    if (!earTag.trim()) {
      newErrors.earTag = 'Ear tag is required';
    } else {
      const exists = await earTagExists(earTag.trim());
      if (exists) {
        newErrors.earTag = 'Ear tag already exists';
      }
    }

    // Sex validation
    if (!sex) {
      newErrors.sex = 'Sex is required';
    }

    // Pen validation
    if (!pen.trim()) {
      newErrors.pen = 'Pen is required';
    }

    // Weight validation (optional but must be positive if provided)
    if (weight.trim()) {
      const weightNum = parseFloat(weight);
      if (isNaN(weightNum) || weightNum <= 0) {
        newErrors.weight = 'Weight must be a positive number';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!(await validateForm())) {
      return;
    }

    setLoading(true);
    try {
      const newCow: Cow = {
        id: Date.now().toString(),
        earTag: earTag.trim(),
        sex: sex as CowSex,
        pen: pen.trim(),
        status,
        weight: weight.trim() ? parseFloat(weight) : undefined,
        lastEventDate: new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString().split('T')[0],
      };

      await saveCow(newCow);
      Alert.alert('Success', 'Cow added successfully', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save cow. Please try again.');
      console.error('Error saving cow:', error);
    } finally {
      setLoading(false);
    }
  };

  const topInset = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 28) + spacing.sm : 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, topInset > 0 && {paddingTop: topInset}]}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}>
          <Text style={styles.cancelButton}>Cancel</Text>
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={1}>
            Add New Cow
          </Text>
        </View>
        <View style={styles.headerButton} />
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.formCard}>
          <Text style={styles.formHint}>Fill in the details below to add a new cow to the catalog.</Text>

          {/* Ear Tag */}
          <View style={styles.field}>
            <Text style={styles.label}>
              Ear Tag <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, errors.earTag && styles.inputError]}
              value={earTag}
              onChangeText={text => {
                setEarTag(text);
                if (errors.earTag) {
                  setErrors({...errors, earTag: ''});
                }
              }}
              placeholder="e.g. E-001"
              placeholderTextColor={colors.textSecondary}
              autoCapitalize="characters"
            />
            {errors.earTag && <Text style={styles.errorText}>{errors.earTag}</Text>}
          </View>

          {/* Sex */}
          <View style={styles.field}>
            <Text style={styles.label}>
              Sex <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.radioGroup}>
              {(['Male', 'Female'] as CowSex[]).map(option => (
                <TouchableOpacity
                  key={option}
                  activeOpacity={0.7}
                  style={[
                    styles.chip,
                    sex === option && styles.chipSelectedPrimary,
                  ]}
                  onPress={() => {
                    setSex(option);
                    if (errors.sex) {
                      setErrors({...errors, sex: ''});
                    }
                  }}>
                  <Text
                    style={[
                      styles.chipText,
                      sex === option && styles.chipTextSelectedWhite,
                    ]}
                    numberOfLines={1}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {errors.sex && <Text style={styles.errorText}>{errors.sex}</Text>}
          </View>

          {/* Pen */}
          <View style={styles.field}>
            <Text style={styles.label}>
              Pen <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, errors.pen && styles.inputError]}
              value={pen}
              onChangeText={text => {
                setPen(text);
                if (errors.pen) {
                  setErrors({...errors, pen: ''});
                }
              }}
              placeholder="e.g. North Barn"
              placeholderTextColor={colors.textSecondary}
              autoCapitalize="words"
            />
            {errors.pen && <Text style={styles.errorText}>{errors.pen}</Text>}
          </View>

          {/* Status */}
          <View style={styles.field}>
            <Text style={styles.label}>
              Status <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.radioGroup}>
              {(['Active', 'In Treatment', 'Deceased'] as CowStatus[]).map(option => {
                const isSelected = status === option;
                const statusBg = isSelected
                  ? (option === 'Active' ? colors.active : option === 'In Treatment' ? colors.inTreatment : colors.deceased)
                  : undefined;
                return (
                  <TouchableOpacity
                    key={option}
                    activeOpacity={0.7}
                    style={[
                      styles.chip,
                      isSelected && {backgroundColor: statusBg, borderColor: statusBg},
                    ]}
                    onPress={() => setStatus(option)}>
                    <Text
                      style={[
                        styles.chipText,
                        isSelected && styles.chipTextSelectedWhite,
                      ]}
                      numberOfLines={1}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Weight */}
          <View style={styles.field}>
            <Text style={styles.label}>
              Weight (kg) <Text style={styles.optional}>(optional)</Text>
            </Text>
            <TextInput
              style={[styles.input, errors.weight && styles.inputError]}
              value={weight}
              onChangeText={text => {
                setWeight(text);
                if (errors.weight) {
                  setErrors({...errors, weight: ''});
                }
              }}
              placeholder="e.g. 450"
              placeholderTextColor={colors.textSecondary}
              keyboardType="decimal-pad"
            />
            {errors.weight && <Text style={styles.errorText}>{errors.weight}</Text>}
          </View>

          <TouchableOpacity
            style={[styles.saveCta, loading && styles.saveCtaDisabled]}
            onPress={handleSave}
            disabled={loading}
            activeOpacity={0.85}>
            {loading ? (
              <ActivityIndicator size="small" color={colors.surface} />
            ) : (
              <Text style={styles.saveCtaText}>Save cow</Text>
            )}
          </TouchableOpacity>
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
  titleContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
  },
  cancelButton: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  formCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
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
  formHint: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  field: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  required: {
    color: colors.error,
  },
  optional: {
    fontWeight: '400',
    color: colors.textSecondary,
    fontSize: fontSize.sm,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    minHeight: 48,
    fontSize: fontSize.md,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  inputError: {
    borderColor: colors.error,
    borderWidth: 1.5,
    backgroundColor: '#FEF2F2',
  },
  errorText: {
    color: colors.error,
    fontSize: fontSize.sm,
    marginTop: spacing.xs,
  },
  radioGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: 40,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelectedPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '500',
  },
  chipTextSelectedWhite: {
    color: colors.surface,
    fontWeight: '600',
  },
  saveCta: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
    minHeight: 52,
    ...Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.25,
        shadowRadius: 6,
      },
      android: {elevation: 4},
    }),
  },
  saveCtaDisabled: {
    opacity: 0.7,
  },
  saveCtaText: {
    fontSize: fontSize.md,
    fontWeight: '700',
    color: colors.surface,
  },
});
