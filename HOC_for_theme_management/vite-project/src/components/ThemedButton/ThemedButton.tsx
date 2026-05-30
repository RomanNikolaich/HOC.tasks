import './ThemedButton.css';

import type { ThemedButtonProps } from '../interface';


export function ThemedButton({ theme, onSwitchTheme }: ThemedButtonProps) {
  return (
    <div className={`themed-button ${theme}`}>
      <p className='theme-title'>Переключить тему</p>
      <button 
        className="theme-btn" 
        type="button" 
        onClick={onSwitchTheme}
      >
        Переключить на {theme === 'dark' ? 'светлую' : 'темную'}
      </button>
    </div>
  );
};
