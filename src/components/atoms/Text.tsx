import React from 'react';
import {Text as RNText, StyleSheet, TextStyle} from 'react-native';
import {colors, fontSize} from '../../theme';

type TextVariant =
  | 'title'
  | 'xl'
  | 'lg'
  | 'md'
  | 'mdSemibold'
  | 'sm'
  | 'smSemibold'
  | 'xs'
  | 'caption'
  | 'error';

interface TextProps {
  variant?: TextVariant;
  color?: 'default' | 'secondary' | 'inverse' | 'error' | 'success';
  children: React.ReactNode;
  style?: TextStyle;
  numberOfLines?: number;
}

const variantStyles: Record<TextVariant, TextStyle> = {
  title: {fontSize: fontSize.xxl, fontWeight: '700'},
  xl: {fontSize: fontSize.xl, fontWeight: '700'},
  lg: {fontSize: fontSize.lg, fontWeight: '700'},
  md: {fontSize: fontSize.md, fontWeight: '500'},
  mdSemibold: {fontSize: fontSize.md, fontWeight: '600'},
  sm: {fontSize: fontSize.sm, fontWeight: '400'},
  smSemibold: {fontSize: fontSize.sm, fontWeight: '600'},
  xs: {fontSize: fontSize.xs, fontWeight: '500'},
  caption: {fontSize: fontSize.xs, fontWeight: '400'},
  error: {fontSize: fontSize.sm, fontWeight: '500'},
};

const colorStyles: Record<string, TextStyle> = {
  default: {color: colors.text},
  secondary: {color: colors.textSecondary},
  inverse: {color: colors.surface},
  error: {color: colors.error},
  success: {color: colors.success},
};

export const AppText: React.FC<TextProps> = ({
  variant = 'md',
  color = 'default',
  children,
  style,
  numberOfLines,
}) => {
  const colorStyle = color === 'error' ? colorStyles.error : colorStyles[color];
  return (
    <RNText
      style={[variantStyles[variant], colorStyle, style]}
      numberOfLines={numberOfLines}>
      {children}
    </RNText>
  );
};
