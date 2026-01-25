import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

import type { SelectChangeEvent } from '@mui/material';
import type { CurrencyCode } from '../../types';
import { currencyOptions } from '../../constants';
import type { RootState } from '../../redux/store';
import { settingActions } from '../../redux/slices';
import './Settings.scss';



const Settings: React.FC = () => {
  const dispath = useDispatch();
  const { currency } = useSelector((state: RootState) => state.settings);

  /**
   * Handles currency selection changes in the settings
   * 
   * @param {SelectChangeEvent} event - The select change event containing the new currency value
   */
  const handleCurrencyChange = (event: SelectChangeEvent) => {
    const selectedCurrency = event.target.value as CurrencyCode;
    dispath(settingActions.setCurrency(selectedCurrency));
  };

  return (
    <Box className="settings-page">
      <Typography variant='h4' textAlign="left" gutterBottom>Settings</Typography>

      <Paper className="paper" elevation={1}>
        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">
              Currency
            </Typography>
            <Typography className='subtitle' variant="subtitle2" color="text.disabled">
              Select the default currency to use in the app
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl size="small" fullWidth>
              <InputLabel id="currency-select-label">Currency</InputLabel>
              <Select
                labelId="currency-select-label"
                id="currency-select"
                value={currency}
                label="Currency"
                onChange={handleCurrencyChange}
                fullWidth
              >
                {currencyOptions.map((option) => (
                  <MenuItem key={option.code} value={option.code}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  )
}

export default Settings;
