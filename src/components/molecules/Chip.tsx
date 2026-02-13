import React from 'react';
import {TouchableOpacity, StyleSheet, ViewStyle, Platform} from 'react-native';
import {AppText} from '../atoms';
import {colors, spacing} from '../../theme';

export type ChipSelectedVariant = 'primary' | 'active' | 'inTreatment' | 'deceased';

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  style?: ViewStyle;
  flex?: boolean;
  selectedVariant?: ChipSelectedVariant;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected,
  onPress,
  style,
  flex,
  selectedVariant = 'primary',
}) => {
  const selectedStyle = selected ? chipSelectedStyles[selectedVariant] : null;
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        selected && selectedStyle,
        flex && styles.chipFlex,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}>
      <AppText
        variant="sm"
        color={selected ? 'inverse' : 'default'}
        style={selected ? styles.textSelected : undefined}
        numberOfLines={1}>
        {label}
      </AppText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: 36,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.04,
        shadowRadius: 2,
      },
      android: {elevation: 1},
    }),
  },
  chipFlex: {
    flex: 1,
    minHeight: 40,
  },
  chipSelectedPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    borderWidth: 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  chipSelectedActive: {
    backgroundColor: colors.active,
    borderColor: colors.active,
    borderWidth: 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  chipSelectedInTreatment: {
    backgroundColor: colors.inTreatment,
    borderColor: colors.inTreatment,
    borderWidth: 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  chipSelectedDeceased: {
    backgroundColor: colors.deceased,
    borderColor: colors.deceased,
    borderWidth: 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  textSelected: {
    fontWeight: '700',
  },
});

const chipSelectedStyles: Record<ChipSelectedVariant, ViewStyle> = {
  primary: styles.chipSelectedPrimary as ViewStyle,
  active: styles.chipSelectedActive as ViewStyle,
  inTreatment: styles.chipSelectedInTreatment as ViewStyle,
  deceased: styles.chipSelectedDeceased as ViewStyle,
};
