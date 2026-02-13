import React from 'react';
import {TextInput, View, StyleSheet, TextInputProps} from 'react-native';
import {colors, spacing, borderRadius, fontSize} from '../../theme';

interface InputProps extends TextInputProps {
  error?: boolean;
  containerStyle?: object;
}

export const Input: React.FC<InputProps> = ({
  error = false,
  containerStyle,
  style,
  ...rest
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <TextInput
        style={[styles.input, error && styles.inputError, style]}
        placeholderTextColor={colors.textSecondary}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  input: {
    backgroundColor: colors.surface,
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
});
