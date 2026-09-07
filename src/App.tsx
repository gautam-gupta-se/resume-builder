import React from 'react';
import { BuilderLayout } from '@/components/layout/BuilderLayout';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

export const App: React.FC = () => {
  return (
      <ErrorBoundary>
        <BuilderLayout />
      </ErrorBoundary>
  );
};

export default App;