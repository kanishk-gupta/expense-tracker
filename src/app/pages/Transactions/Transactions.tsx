import { useMemo, useState, useEffect, type FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import DeleteIcon from '@mui/icons-material/Delete';

import type { IHeadCell, TOrder, Transaction } from '../../types';
import type { RootState } from '../../redux/store';
import {
  TransactionDialog,
  EnhancedTableHead,
  EnhancedTablePagination,
  TooltipIconButton,
  ConfirmationDialog,
} from '../../components';
import { transactionActions } from '../../redux/slices';
import './Transactions.scss';
import { formatAmount, formatDatetime } from '../../utils';

const headCells: IHeadCell[] = [
  {
    key: 'type',
    disablePadding: false,
    label: 'Type',
  },
  {
    key: 'datetime',
    disablePadding: false,
    label: 'Date & Time',
  },
  {
    key: 'amount',
    numeric: true,
    disablePadding: false,
    label: 'Amount',
  },
  {
    key: 'action',
    disablePadding: false,
    sortable: false,
    label: '',
  },
];

type TConfirmDialogState = {
  isOpen: boolean;
  id: string | null
};

const Transactions: FC = () => {
  const dispath = useDispatch();
  const { currencySymbol } = useSelector((state: RootState) => state.settings);
  const { transactions } = useSelector((state: RootState) => state.transactions);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [order, setOrder] = useState<TOrder>('desc');
  const [orderBy, setOrderBy] = useState('datetime');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [editTransaction, setEditTransaction] = useState<Transaction | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<TConfirmDialogState>({ isOpen: false, id: null });
  
  const totalExpense = useMemo(() => {
    return transactions.reduce((sum, value) => {
      const sign = value.type === 'credit' ? 1 : -1;
      return sum + sign * value.amount;
    }, 0);
  }, [transactions]);

  const sortedRows = useMemo(() => {
    return [...transactions].sort((a, b) => {
      const aVal = a[orderBy as keyof Transaction];
      const bVal = b[orderBy as keyof Transaction];
      if (aVal < bVal) return order === 'asc' ? -1 : 1;
      if (aVal > bVal) return order === 'asc' ? 1 : -1;
      return 0;
    })
    .slice(page * pageSize, page * pageSize + pageSize);
  }, [transactions, order, orderBy, page, pageSize]);

  useEffect(() => {
    if (!dialogOpen) { setEditTransaction(null) }
  }, [dialogOpen]);

  /**
   * Open or close the transaction dialog
   */
  const toogleTxnDialog = () => {
    setDialogOpen(open => !open);
  };

  /**
   * Handle sort change for a column
   *
   * @param {string} key
   * @returns {void}
   */
  const handleSort = (key: string): void => {
    const isAsc = orderBy === key && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(key);
  };
  

  /**
   * Handle page change
   *
   * @param {number} newPage
   * @returns {void}
   */
  const handleChangePage = (_event:React.MouseEvent<HTMLButtonElement, MouseEvent> | null, newPage: number): void => {
    setPage(newPage);
  };

  /**
   * Handle page size change
   *
   * @param {React.ChangeEvent<HTMLInputElement>} event
   * @returns {void}
   */
  const handlePageSizeChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setPageSize(parseInt(event.target.value, 10));
    setPage(0);
  };

  /**
   * Opens edit transaction dialog
   *
   * @param { Transaction } row
   */
  const handleEditDialog = (row: Transaction): void => {
    setEditTransaction(row);
    toogleTxnDialog();
  };

  /**
   * Open delete confirmation dialog
   *
   * @param { React.MouseEvent<HTMLButtonElement, MouseEvent> } event
   * @param { string } txnId
   * @returns { void }
   */
  const confirmDeleteTxn = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>, txnId: string): void => {
    event.stopPropagation();
    // Remove focus from the button to prevent aria-hidden warning when dialog opens
    (event.currentTarget as HTMLButtonElement).blur();
    setConfirmDialog({ isOpen: true, id: txnId });
  };

  /**
   * Handle transaction delete after confirmation
   *
   * @param { boolean | undefined } response
   * @returns { void }
   */
  const handleTxnDelete = (response: boolean | undefined): void => {
    if (response && confirmDialog.id) {
      const txnId = confirmDialog.id;
      dispath(transactionActions.deleteTransaction(txnId));
    }
    setConfirmDialog(confirmOpen => ({ isOpen: !confirmOpen.isOpen, id: null }));
  };

  return (
    <Box className="expense-transactions">
      <Box className="header">
        <Typography variant='h4' textAlign="left">Transactions</Typography>
        <Button variant="contained" onClick={toogleTxnDialog}>Add Transaction</Button>
      </Box>

      <ExpenseSummary totalExpense={totalExpense} />

      {/* Transaction List */}
      <Paper elevation={1} className='records'>
        <Typography variant="h6">
          Transactions
        </Typography>

        {!transactions?.length ? (
          <Typography textAlign="center" color='textSecondary'>No transactions added yet</Typography>
        ) : (
          <>
            <TableContainer>
              <Table size="small">
                <EnhancedTableHead
                  headCells={headCells}
                  onSort={handleSort}
                  order={order}
                  orderBy={orderBy}
                  rowCount={sortedRows.length}
                />
                <TableBody>
                  {sortedRows.map(row => (
                    <TableRow
                      hover
                      className='records-row'
                      key={row.id}
                      onClick={() => handleEditDialog(row)}
                    >
                      <TableCell>
                        <Typography>{row.type === 'debit' ? 'Expense' : 'Income'}</Typography>
                        <Typography noWrap className='note' color="textDisabled">{row.note}</Typography>
                      </TableCell>
                      <TableCell className='records-cell' >{formatDatetime(row.datetime, 'llll')}</TableCell>
                      <TableCell sx={{ color: row.type === 'credit' ? 'success.main' : 'error.main' }} align="right">
                        {formatAmount(row.amount, row.type, currencySymbol)}
                      </TableCell>
                      <TableCell className='action-cell'>
                        <TooltipIconButton
                          tooltipProps={{ title: 'Delete Transaction' }}
                          iconButtonProps={{ color: 'error' }}
                          onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => confirmDeleteTxn(event, row.id)}
                        >
                          <DeleteIcon fontSize="small" />
                        </TooltipIconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <EnhancedTablePagination
              page={page}
              rowsPerPage={pageSize}
              count={transactions.length}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handlePageSizeChange}
            />
          </>
        )}
      </Paper>

      <TransactionDialog open={dialogOpen} onClose={toogleTxnDialog} transactionValue={editTransaction} />
      <ConfirmationDialog
        isOpen={confirmDialog.isOpen}
        title="Delete Transaction"
        subtitle="Are you sure you want to delete this transaction? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="error"
        onDialogClose={handleTxnDelete}
      />
    </Box>
  )
};


type TSummary = {
  totalExpense: number;
};

const ExpenseSummary: FC<TSummary> = ({ totalExpense }) => {
  const { currency } = useSelector((state: RootState) => state.settings);

  return (
    <Paper elevation={1} className='summary'>
      <Typography variant="h6">
        Total Expense
      </Typography>
      <Typography
        variant="h6"
        className={totalExpense >= 0 ? 'balance balance-positive' : 'balance balance-negative'}
      >
        {totalExpense.toFixed(2)} {currency}
      </Typography>
    </Paper>
  )
};

export default Transactions;
