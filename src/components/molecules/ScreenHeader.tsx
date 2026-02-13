import React from 'react';
import {View, TouchableOpacity, StyleSheet, Platform} from 'react-native';
import {AppText} from '../atoms';
import {colors, layout, spacing, ANDROID_TOP_INSET} from '../../theme';

type LeftAction = 'back' | 'none';
type RightAction = 'button' | 'none';

interface ScreenHeaderProps {
  title: string;
  leftAction?: LeftAction;
  rightAction?: RightAction;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  leftLabel?: string;
  rightLabel?: string;
  /** Apply top inset style (e.g. for Android status bar) */
  useTopInset?: boolean;
  /** When left is back, show only label (no arrow) e.g. for Cancel */
  hideLeftArrow?: boolean;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  leftAction = 'none',
  rightAction = 'none',
  onLeftPress,
  onRightPress,
  leftLabel = 'Cancel',
  rightLabel = '+ Add Cow',
  useTopInset = false,
  hideLeftArrow = false,
}) => {
  return (
    <View style={[styles.header, useTopInset && styles.headerWithTopInset]}>
      <View style={layout.headerButtonSlot}>
        {leftAction === 'back' && onLeftPress && (
          <TouchableOpacity
            style={styles.backTouchable}
            onPress={onLeftPress}
            activeOpacity={0.7}>
            {!hideLeftArrow && (
              <AppText variant="md" style={styles.backArrow}>
                ‹
              </AppText>
            )}
            <AppText
              variant="mdSemibold"
              color={hideLeftArrow ? 'secondary' : 'default'}
              style={!hideLeftArrow ? styles.primaryText : undefined}>
              {leftLabel}
            </AppText>
          </TouchableOpacity>
        )}
      </View>

      <View style={layout.headerTitleSlot}>
        <AppText variant="lg" numberOfLines={1}>
          {title}
        </AppText>
      </View>

      <View style={layout.headerButtonSlot}>
        {rightAction === 'button' && onRightPress && (
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={onRightPress}
            activeOpacity={0.7}>
            <AppText variant="mdSemibold" color="inverse">
              {rightLabel}
            </AppText>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    ...layout.headerBar,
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
  headerWithTopInset: {
    paddingTop: ANDROID_TOP_INSET,
  },
  backTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
    paddingLeft: spacing.xs,
  },
  backArrow: {
    fontSize: 28,
    color: colors.primary,
    fontWeight: '300',
    marginRight: 2,
    lineHeight: 32,
  },
  primaryText: {
    color: colors.primary,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 24,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
