import { type FC, useEffect } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Grid from '@mui/material/Grid';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputAdornment from '@mui/material/InputAdornment';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import useMediaQuery from '@mui/material/useMediaQuery';
import Divider from '@mui/material/Divider';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTheme } from '@mui/material/styles';
import { useForm, useFieldArray, useWatch, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { MobileDateTimePicker } from '@mui/x-date-pickers/MobileDateTimePicker';

import type { Transaction, NewTransactionProps } from '../../types';
import type { RootState } from '../../redux/store';
import { transactionActions } from '../../redux/slices';
import './TransactionDialog.scss';

type TransactionFormProps = {
  transactions: NewTransactionProps[];
};

type TDialog = {
  open: boolean;
  onClose: () => void;
  transactionValue?: Transaction | null
};

type AmountFieldProps = {
  index: number;
  control: any;
  errors: any;
  currencySymbol: string;
};

const transactionRowSchema = yup.object().shape({
  amount: yup
    .number()
    .typeError('Amount must be a number')
    .required('Amount is required')
    .positive('Amount must be greater than 0'),
  /* amount: yup
    .string()
    .required('Amount is required')
    .test('is-positive', 'Amount must be greater than 0', (value) => {
      const num = parseFloat(value || '0');
      return num > 0;
    }), */
  type: yup
    .string()
    .oneOf(['credit', 'debit'], 'Invalid type')
    .default('debit')
    .required('Type is required'),
  note: yup.string().max(250, 'Note must be at less than 250 characters').optional(),
  // datetime: yup.string().required('Datetime is required'),
  datetime: yup.mixed<Dayjs>().required('Datetime is required')
    .test('is-valid-date', 'Invalid date', (value) => value && dayjs.isDayjs(value) && value.isValid()),
});

const formSchema = yup.object().shape({
  transactions: yup.array().of(transactionRowSchema).min(1).required(),
});

const createEmptyRow = (): NewTransactionProps => ({
  amount:  0,
  type: 'debit',
  note: '',
  datetime: dayjs()
});

const MAX_TRANSACTIONS = 10;

const TransactionDialog: FC<TDialog> = ({ open, onClose, transactionValue }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const { currencySymbol } = useSelector((state: RootState) => state.settings);
  const isEdit = !!transactionValue?.id;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TransactionFormProps>({
    resolver: yupResolver(formSchema),
    defaultValues: {
      transactions: [createEmptyRow()],
    },
  });

  const { fields, append, remove } = useFieldArray({
    name: 'transactions',
    control,
  });

  useEffect(() => {
    if (open && isEdit) {
      reset({ transactions : [{
        amount: transactionValue.amount,
        type: transactionValue.type,
        note: transactionValue.note,
        datetime: dayjs(transactionValue.datetime),
      }]})
    } else {
      reset({ transactions: [createEmptyRow()] })
    }
  }, [open, reset, transactionValue]);

  /**
   * On close of transaction dialog
   */
  const handleClose = () => {
    onClose();
  };

  /* const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries((formData as any).entries());
    const email = formJson.email;
    console.log(email);
    onClose();
  }; */

  /**
   * Adds an new transaction row upto 10
   */
  const handleAddRow = () => {
    if (fields.length < MAX_TRANSACTIONS) {
      append(createEmptyRow());
    }
  };

  /**
   * Remove a row for transaction form
   *
   * @param {number} index
   */
  const handleRemoveRow = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  /**
   * Handle add / update of transactions
   *
   * @param { TransactionFormProps } data
   */
  const onSubmit = (data: TransactionFormProps) => {
    // console.log("Data : ", data);
    if (transactionValue?.id) {
      const row = data.transactions[0];
      dispatch(transactionActions.updateTransaction({
        id: transactionValue?.id,
        amount: Number(row.amount),
        type: row.type,
        note: row.note?.trim(),
        datetime: dayjs(row.datetime).format('YYYY-MM-DD hh:mm:ss A'),
      }))
    } else {
      const payload = data.transactions.filter(row => row.amount > 0).map(row => ({
        amount: Number(row.amount),
        type: row.type,
        note: row.note?.trim(),
        datetime: dayjs(row.datetime).format('YYYY-MM-DD hh:mm:ss A'),
      }));
      console.log("payload : ", payload);

      if (payload.length > 0) {
        dispatch(transactionActions.addTransactions(payload));
      }
    }
    onClose();
  };


  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Dialog
        className='transaction-dialog'
        open={open}
        onClose={handleClose}
        fullScreen={fullScreen}
        maxWidth="md"
        aria-labelledby="transaction-dialog-title"
      >
        <DialogTitle className='test-class' id="transaction-dialog-title">{isEdit ? 'Edit Transaction' : 'Add Transactions'}</DialogTitle>
        <DialogContent dividers>
          {!isEdit && <DialogContentText variant='body2' color="textSecondary" gutterBottom>
            You can add multiple transactions at once (upto 10 transactions). Amount can be credit
            (money in) or debit (money out).
          </DialogContentText>}
          <form noValidate id="transaction-form" onSubmit={handleSubmit(onSubmit)} className='form-rows'>
            {fields.map((field, index) => (
              <Box key={`${field.id}_${index}`}>
                <Box className='txn-row'>
                  <Grid container spacing={2} alignItems="flex-start">
                    {/* Type */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Controller
                        name={`transactions.${index}.type`}
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            select
                            label="Type"
                            size="small"
                            error={!!errors.transactions?.[index]?.type}
                            helperText={errors.transactions?.[index]?. type?.message}
                            className="input-field"
                            required
                            fullWidth
                          >
                            <MenuItem value="credit">Income</MenuItem>
                            <MenuItem value="debit">Expense</MenuItem>
                          </TextField>
                        )}
                      />
                    </Grid>

                    {/* Amount */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      <AmountField
                        index={index}
                        control={control}
                        errors={errors}
                        currencySymbol={currencySymbol}
                      />
                    </Grid>

                    {/* Date & Time */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Controller
                        name={`transactions.${index}.datetime`}
                        control={control}
                        render={({ field }) => (
                          <MobileDateTimePicker
                            {...field}
                            label="Datetime"
                            format="DD/MM/YYYY hh:mm A"
                            ampm
                            formatDensity='dense'
                            slotProps={{
                              textField: {
                                fullWidth: true,
                                size: 'small',
                                error: !!errors.transactions?.[index]?.datetime,
                                helperText: errors.transactions?.[index]?.datetime?.message as string | undefined,
                                className: 'add-tx-dialog__field add-tx-dialog__field--datetime',
                              },
                            }}
                          />
                        )}
                      />
                    </Grid>

                    {/* Note */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Controller
                        name={`transactions.${index}.note`}
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label="Note"
                            placeholder='Note (optional)'
                            size="small"
                            error={!!errors.transactions?.[index]?.note}
                            helperText={errors.transactions?.[index]?.note?.message}
                            className="input-field"
                            fullWidth
                            inputProps={{ maxLength: 250 }}
                          />
                        )}
                      />
                    </Grid>
                  </Grid>

                  {!isEdit && <IconButton
                    aria-label="remove"
                    onClick={() => handleRemoveRow(index)}
                    size="small"
                    className="remove"
                    disabled={fields.length === 1}
                    color="error"
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>}
                </Box>
                {(index < fields.length - 1) && <Divider className='divider'/>}
              </Box>
            ))}
          </form>

          {!isEdit && <Button
            aria-label="Add transaction"
            onClick={handleAddRow}
            size="small"
            className="add-button"
            color="primary"
            startIcon={<AddIcon fontSize="small" />}
            disabled={fields.length >= MAX_TRANSACTIONS}
          >
            Add Transaction
          </Button>}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" form="transaction-form">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </LocalizationProvider>
  )
};

const AmountField: FC<AmountFieldProps> = ({ index, control, errors, currencySymbol }) => {

  const type = useWatch({
    control,
    name: `transactions.${index}.type`,
    defaultValue: 'debit',
  });
  const prefix = type === 'credit' ? '+' : '-';

  return (
    <Controller
      name={`transactions.${index}.amount`}
      control={control}
      render={({ field }) => (
        <FormControl
          size="small"
          error={!!errors.transactions?.[index]?.amount}
          required
          fullWidth
        >
          <InputLabel htmlFor="adornment-amount">Amount</InputLabel>
          <OutlinedInput
            {...field}
            id="adornment-amount"
            type='number'
            inputProps={{
              min: 0
            }}
            startAdornment={
              <InputAdornment position="start" sx={{ color: type === 'credit' ? 'success.main' : 'error.main' }}>
                {prefix} {currencySymbol}
              </InputAdornment>
            }
            label="Amount"
          />
          <FormHelperText>{errors.transactions?.[index]?.amount?.message}</FormHelperText>
        </FormControl>
      )}
    />
  );
};

export default TransactionDialog;
