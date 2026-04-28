import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TaskProvider } from './src/context/TaskContext';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    // Wrap the app in TaskProvider to share the global state
    <TaskProvider>
      <SafeAreaProvider>
        <AppNavigator />
      </SafeAreaProvider>
    </TaskProvider>
  );
};

export default App;
