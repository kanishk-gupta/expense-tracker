export interface IHeadCell {
  key: string;
  label: string;
  numeric?: boolean;
  disablePadding?: boolean;
  sortable?: boolean;
};

export type TOrder = 'asc' | 'desc';