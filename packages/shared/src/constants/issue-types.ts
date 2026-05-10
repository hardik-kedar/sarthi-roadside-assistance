export const ISSUE_TYPES = [
  { value: 'flat_tire', label: 'Flat tire' },
  { value: 'battery_dead', label: 'Battery dead' },
  { value: 'fuel_empty', label: 'Fuel empty' },
  { value: 'engine_issue', label: 'Engine issue' },
  { value: 'towing', label: 'Towing' },
  { value: 'other', label: 'Other' }
] as const;

export type IssueType = (typeof ISSUE_TYPES)[number]['value'];
