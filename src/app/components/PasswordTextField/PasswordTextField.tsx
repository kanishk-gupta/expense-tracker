import { useState, type FC } from 'react';
import { Controller } from 'react-hook-form';

import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput, { type OutlinedInputProps } from '@mui/material/OutlinedInput';
import FormHelperText from '@mui/material/FormHelperText';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

type TPasswordProps = {
  name: string;
  label: string;
  placeholder?: string;
  control: any;
  errors: any;
};

const PasswordTextField: FC<TPasswordProps & OutlinedInputProps> = ({ name, label, placeholder, control, errors, ...rest }) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  /**
   * Toogle show/hide password
   */
  const toogleShowPassword = () => {
    setShowPassword(showPassword => !showPassword);
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControl
          size="small"
          error={!!errors[name]}
          required
          fullWidth
        >
          <InputLabel htmlFor="adornment-password">{label}</InputLabel>
          <OutlinedInput
            {...field}
            label={label}
            id="adornment-password"
            type={showPassword ? 'text' : 'password'}
            placeholder={placeholder ? placeholder : label}
            fullWidth
            {...rest}
            endAdornment={
              <InputAdornment position="end">
                <IconButton edge="end" onClick={toogleShowPassword}>
                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            }
          />
          <FormHelperText>{errors[name]?.message}</FormHelperText>
        </FormControl>
      )}
    />
  );
};
export default PasswordTextField;