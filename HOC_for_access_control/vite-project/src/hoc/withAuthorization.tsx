import type { ComponentType } from 'react';
import { AccessDenied } from '../components/AccessDenied/AccessDenied';


interface WithAuthorizationProps {
  currentUser?: {
    roles: string[];
  };
}

export function withAuthorization<P extends object>(
  WrappedComponent: ComponentType<P>,
  allowedRoles: string[]
) {
  function WithAuthorizationComponent(props: P & WithAuthorizationProps) {
    const { currentUser, ...restProps } = props;
    

    const hasAccess = currentUser?.roles?.some(role => allowedRoles.includes(role));
    
    if (!hasAccess) {
      return <AccessDenied />;
    }
    
    return <WrappedComponent {...(restProps as P)} />;
  }

  WithAuthorizationComponent.displayName = `withAuthorization(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return WithAuthorizationComponent;
};
