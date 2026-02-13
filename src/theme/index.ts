/**
 * Theme: colors, spacing, typography, and shared style helpers.
 * Use these across atoms/molecules/organisms for consistency.
 */

import {Platform} from 'react-native';

export {colors, getStatusColor} from './colors';
export {spacing, borderRadius, fontSize} from './spacing';
import {spacing} from './spacing';

/** Used for Android header/content top padding (status bar + spacing). No inline style needed. */
export const ANDROID_TOP_INSET = 36;

export const typography = {
  title: {fontSize: 28, fontWeight: '700' as const},
  xl: {fontSize: 20, fontWeight: '700' as const},
  lg: {fontSize: 18, fontWeight: '700' as const},
  md: {fontSize: 16, fontWeight: '500' as const},
  mdSemibold: {fontSize: 16, fontWeight: '600' as const},
  sm: {fontSize: 14, fontWeight: '400' as const},
  smSemibold: {fontSize: 14, fontWeight: '600' as const},
  xs: {fontSize: 12, fontWeight: '500' as const},
};

/** Shadow for header/surface bars */
export const shadowHeader = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 2,
  },
  android: {elevation: 2},
});

/** Shadow for cards and elevated content */
export const shadowCard = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  android: {elevation: 3},
});

/** Shadow for primary buttons */
export const shadowPrimary = Platform.select({
  ios: {
    shadowColor: '#2E7D32',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  android: {elevation: 4},
});

export const layout = {
  screenContainer: {flex: 1},
  centerContent: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  headerBar: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    minHeight: 56,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.md,
  },
  headerTitleSlot: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingHorizontal: spacing.sm,
  },
  headerButtonSlot: {
    minWidth: 72,
    minHeight: 44,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
};
