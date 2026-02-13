import React from 'react';
import {View, StyleSheet} from 'react-native';
import {AppText, Input} from '../atoms';
import {colors, spacing} from '../../theme';

interface LabeledInputProps {
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  value: string;
  onChangeText: (text: string) => void;
  onClearError?: () => void;
  placeholder?: string;
  keyboardType?: 'default' | 'decimal-pad';
  autoCapitalize?: 'none' | 'words' | 'characters';
}

export const LabeledInput: React.FC<LabeledInputProps> = ({
  label,
  required,
  optional,
  error,
  value,
  onChangeText,
  onClearError,
  placeholder,
  keyboardType = 'default',
  autoCapitalize = 'none',
}) => {
  const handleChange = (text: string) => {
    onChangeText(text);
    if (error && onClearError) onClearError();
  };

  return (
    <View style={styles.field}>
      <View style={styles.labelRow}>
        <AppText variant="mdSemibold" color="default">
          {label}{' '}
          {required && <AppText variant="mdSemibold" color="error">*</AppText>}
        </AppText>
        {optional && (
          <AppText variant="sm" color="secondary">
            (optional)
          </AppText>
        )}
      </View>
      <Input
        value={value}
        onChangeText={handleChange}
        placeholder={placeholder}
        error={!!error}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
      />
      {error ? (
        <AppText variant="error" color="error" style={styles.errorText}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  field: {
    marginBottom: spacing.lg,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  errorText: {
    marginTop: spacing.xs,
  },
});
