import type { FC } from 'react';

import TablePagination from '@mui/material/TablePagination';


type TEnhancedTablePagination = {
  rowsPerPageOptions?: number[];
  count: number;
  rowsPerPage: number;
  page: number;
  onPageChange: (event: React.MouseEvent<HTMLButtonElement, MouseEvent> | null, newPage: number) => void;
  onRowsPerPageChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

const EnhancedTablePagination: FC<TEnhancedTablePagination> = ({
  rowsPerPageOptions = [10, 50, 100],
  count,
  rowsPerPage,
  page,
  onPageChange,
  onRowsPerPageChange,
}) => {

  return (
    <TablePagination
      rowsPerPageOptions={rowsPerPageOptions}
      component="div"
      count={count}
      rowsPerPage={rowsPerPage}
      page={page}
      onPageChange={onPageChange}
      onRowsPerPageChange={onRowsPerPageChange}
    />
  );
};

export default EnhancedTablePagination;
