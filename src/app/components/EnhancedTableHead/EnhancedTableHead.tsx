import type { FC } from 'react';

import TableHead from '@mui/material/TableHead';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Checkbox from '@mui/material/Checkbox';
// import Box from '@mui/material/Box';
// import { visuallyHidden } from '@mui/utils';

import type { IHeadCell, TOrder } from '../../types';


type TEnhancedTable = {
  showSelectAll?: boolean;
  numSelected?: number;
  onSort: (key: string) => void;
  onSelectAllClick?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  orderBy?: string;
  order?: TOrder;
  rowCount?: number;
  headCells: IHeadCell[];
};

const EnhancedTableHead: FC<TEnhancedTable> = ({
  showSelectAll = false,
  numSelected = 0,
  rowCount = 0,
  onSort,
  onSelectAllClick,
  headCells,
  orderBy = 'id',
  order = 'asc'
}) => {

  return (
    <TableHead>
      <TableRow>
        {showSelectAll && <TableCell padding="checkbox">
          <Checkbox
            color="primary"
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
          />
        </TableCell>}
        {headCells.map((headCell) => {
          if (headCell.sortable === false) {
            return (
              <TableCell
                key={headCell.key}
                align={headCell.numeric ? 'right' : 'left'}
                padding={headCell?.disablePadding ? 'none' : 'normal'}
              >
                {headCell.label}
              </TableCell>
            );
          }

          return (
            <TableCell
              key={headCell.key}
              align={headCell.numeric ? 'right' : 'left'}
              padding={headCell?.disablePadding ? 'none' : 'normal'}
              sortDirection={orderBy === headCell.key ? order : 'asc'}
            >
              <TableSortLabel
                active={orderBy === headCell.key}
                direction={orderBy === headCell.key ? order : 'asc'}
                onClick={() => onSort(headCell.key)}
              >
                {headCell.label}
                {/* {orderBy === headCell.key ? (
                  <Box component="span" sx={visuallyHidden}>
                    {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                  </Box>
                ) : null} */}
              </TableSortLabel>
            </TableCell>
          )
        })}
      </TableRow>
    </TableHead>
  );
};

export default EnhancedTableHead;
