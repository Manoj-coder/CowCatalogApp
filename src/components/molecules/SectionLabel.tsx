import React from 'react';
import {View, StyleSheet} from 'react-native';
import {AppText} from '../atoms';
import {spacing} from '../../theme';

interface SectionLabelProps {
  label: string;
  style?: object;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({label, style}) => {
  return (
    <View style={[styles.container, style]}>
      <AppText variant="smSemibold" color="secondary">
        {label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.sm,
  },
});
