export const colors = {
  primary: '#2E7D32',
  primaryDark: '#1B5E20',
  primaryLight: '#4CAF50',
  secondary: '#FF6F00',
  background: '#F0F4F0',
  surface: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  borderLight: '#E8EDE8',
  error: '#DC2626',
  success: '#16A34A',
  warning: '#F59E0B',
  info: '#2563EB',
  active: '#16A34A',
  inTreatment: '#EA580C',
  deceased: '#6B7280',
};

export function getStatusColor(status: string): string {
  switch (status) {
    case 'Active':
      return colors.active;
    case 'In Treatment':
      return colors.inTreatment;
    case 'Deceased':
      return colors.deceased;
    default:
      return colors.textSecondary;
  }
}
