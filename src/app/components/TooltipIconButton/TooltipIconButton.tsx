import type { FC } from 'react';

import Tooltip, { type TooltipProps } from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import type { IconButtonProps } from '@mui/material';

interface ITooltipIconButton {
  tooltipProps:  Omit<TooltipProps, 'children'>;
  iconButtonProps?:  Partial<Omit<IconButtonProps, 'children' | 'onClick'>>;
  onClick: IconButtonProps['onClick'];
  children: React.ReactNode;
};

const TooltipIconButton: FC<ITooltipIconButton> = ({
  tooltipProps,
  iconButtonProps,
  children,
  onClick
}) => {
  return (
    <Tooltip {...tooltipProps}>
      <IconButton {...iconButtonProps} onClick={onClick}>
        {children}
      </IconButton>
    </Tooltip>
  );
};

export default TooltipIconButton;