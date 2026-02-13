import React, {useState} from 'react';
import {View, StyleSheet, ScrollView, SafeAreaView, Alert, Platform} from 'react-native';
import type {StackScreenProps} from '@react-navigation/stack';
import type {RootStackParamList} from '../types';
import {Cow, CowSex, CowStatus} from '../types';
import {saveCow, earTagExists, saveEvent} from '../storage/cowStorage';
import {ScreenHeader} from '../components/molecules/ScreenHeader';
import {LabeledInput, RadioChips} from '../components/molecules';
import {Card, Button, AppText} from '../components/atoms';
import {colors, spacing} from '../theme';

type Props = StackScreenProps<RootStackParamList, 'AddCow'>;

const SEX_OPTIONS: CowSex[] = ['Male', 'Female'];
const STATUS_OPTIONS: CowStatus[] = ['Active', 'In Treatment', 'Deceased'];

export const AddCowScreen: React.FC<Props> = ({navigation}) => {
  const [earTag, setEarTag] = useState('');
  const [sex, setSex] = useState<CowSex | ''>('');
  const [pen, setPen] = useState('');
  const [status, setStatus] = useState<CowStatus>('Active');
  const [weight, setWeight] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = async (): Promise<boolean> => {
    const newErrors: Record<string, string> = {};
    if (!earTag.trim()) {
      newErrors.earTag = 'Ear tag is required';
    } else {
      const exists = await earTagExists(earTag.trim());
      if (exists) newErrors.earTag = 'Ear tag already exists';
    }
    if (!sex) newErrors.sex = 'Sex is required';
    if (!pen.trim()) newErrors.pen = 'Pen is required';
    if (weight.trim()) {
      const w = parseFloat(weight);
      if (isNaN(w) || w <= 0) newErrors.weight = 'Weight must be a positive number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!(await validateForm())) return;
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
      if (newCow.weight != null) {
        await saveEvent({
          id: `ev-${newCow.id}-${Date.now()}`,
          cowId: newCow.id,
          type: 'Weight Check',
          date: newCow.lastEventDate,
          description: 'Initial weight recorded',
          weight: newCow.weight,
        });
      }
      Alert.alert('Done', 'Cow added to catalog.', [
        {text: 'OK', onPress: () => navigation.goBack()},
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save cow. Please try again.');
      console.error('Error saving cow:', error);
    } finally {
      setLoading(false);
    }
  };

  const useTopInset = Platform.OS === 'android';

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Add New Cow"
        leftAction="back"
        onLeftPress={() => navigation.goBack()}
        leftLabel="Cancel"
        hideLeftArrow
        useTopInset={useTopInset}
      />
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Card>
          <AppText variant="sm" color="secondary" style={styles.hint}>
            Ear tag must be unique. All fields marked with * are required.
          </AppText>

          <LabeledInput
            label="Ear Tag"
            required
            error={errors.earTag}
            value={earTag}
            onChangeText={setEarTag}
            onClearError={() => setErrors(e => ({...e, earTag: ''}))}
            placeholder="e.g. E-001"
            autoCapitalize="characters"
          />

          <RadioChips<CowSex>
            label="Sex"
            options={SEX_OPTIONS}
            value={sex}
            onChange={s => {
              setSex(s);
              if (errors.sex) setErrors(e => ({...e, sex: ''}));
            }}
          />
          {errors.sex ? (
            <AppText variant="error" color="error" style={styles.errorText}>
              {errors.sex}
            </AppText>
          ) : null}

          <LabeledInput
            label="Pen"
            required
            error={errors.pen}
            value={pen}
            onChangeText={setPen}
            onClearError={() => setErrors(e => ({...e, pen: ''}))}
            placeholder="e.g. North Barn"
            autoCapitalize="words"
          />

          <RadioChips<CowStatus>
            label="Status"
            options={STATUS_OPTIONS}
            value={status}
            onChange={setStatus}
            getSelectedVariant={s => (s === 'Active' ? 'active' : s === 'In Treatment' ? 'inTreatment' : 'deceased')}
          />

          <LabeledInput
            label="Weight (kg)"
            optional
            error={errors.weight}
            value={weight}
            onChangeText={setWeight}
            onClearError={() => setErrors(e => ({...e, weight: ''}))}
            placeholder="e.g. 450"
            keyboardType="decimal-pad"
          />

          <Button
            label="Add to catalog"
            onPress={handleSave}
            loading={loading}
            style={styles.submitButton}
          />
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
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  hint: {
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  errorText: {
    marginTop: -spacing.sm,
    marginBottom: spacing.sm,
  },
  submitButton: {
    marginTop: spacing.sm,
    minHeight: 52,
  },
});
