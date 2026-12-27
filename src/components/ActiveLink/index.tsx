import Link, { LinkProps } from 'next/link';
import { useRouter } from 'next/router';
import React, { ReactElement, cloneElement } from 'react';

interface ActiveLinkProps extends LinkProps {
    children: ReactElement;
    activeClassName: string;
}

const ActiveLink: React.FC<ActiveLinkProps> = ({ children, activeClassName, ...rest }) => {
 const { asPath } = useRouter();

 const path = asPath.split(/[?#]/)[0];
 const active = path === rest.href || (rest.href === '/posts' && path.startsWith('/posts/'));
 const className = active ? activeClassName : '';

  return  (
      <Link {...rest}>
          { cloneElement(children, {
              className,
              'aria-current': active ? 'page' : undefined,
          }) }
      </Link>
  );
}

export default ActiveLink;
