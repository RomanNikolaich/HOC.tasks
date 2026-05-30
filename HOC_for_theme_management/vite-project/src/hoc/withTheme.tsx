/*import type { ComponentType } from 'react';

export function withTheme<P extends { theme: string }>(
  WrappedComponent: ComponentType<P>
) {
  function WithThemeComponent(props: P) {
    return <WrappedComponent {...(props as P)} />;
  }

  WithThemeComponent.displayName = `withTheme(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return WithThemeComponent;
};*/

import { forwardRef } from 'react';
import type { ComponentType } from 'react';

export function withTheme<P extends { theme: string }>(
  WrappedComponent: ComponentType<P>
) {
  const WithThemeComponent = forwardRef<HTMLElement, P>(
    (props, ref) => {
      
      return <WrappedComponent {...(props as P)} ref={ref}/>;
    }
  );

  WithThemeComponent.displayName = `withTheme(${WrappedComponent.displayName || WrappedComponent.name})`;
  
  return WithThemeComponent;
};
