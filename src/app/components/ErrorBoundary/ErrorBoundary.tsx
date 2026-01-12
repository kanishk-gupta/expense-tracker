import React from 'react';
import Box from '@mui/material/Box';

interface IProps {
  children: React.ReactNode
};

interface IState {
  hasError: boolean;
  error?: Error
};

export default class ErrorBoundary extends React.Component<IProps, IState> {
  public state: IState;

  constructor(props: IProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): IState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <Box>
          <h1>Something went wrong.</h1>
        </Box>
      );
    }
    return this.props.children;
  }
};
