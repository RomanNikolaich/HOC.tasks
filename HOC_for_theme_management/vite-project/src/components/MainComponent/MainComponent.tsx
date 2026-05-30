import { useState, useRef } from 'react';
import './MainComponent.css';
import { ThemedButton } from '../ThemedButton/ThemedButton';
import { withTheme } from '../../hoc/withTheme';


const ThemedButtonWithTheme = withTheme(ThemedButton);

export function MainComponent() {
  const ref = useRef(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const onSwitchTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`app ${theme}`}>
      <ThemedButtonWithTheme 
        theme={theme} 
        onSwitchTheme={onSwitchTheme} 
        ref={ref}
      />
    </div>
  );
};
