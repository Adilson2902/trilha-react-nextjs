import React from 'react';
import ActiveLink from '../ActiveLink';
import SignInButton from '../SignInButton';
import styles from './styles.module.scss';

const Header: React.FC = () => {

  return <header className={styles.headerContainer}>
         <div className={styles.headerContent}>
             <img src='/images/logo.svg' alt='ig.news' />
             <nav aria-label="Principal">
                 <ActiveLink activeClassName={styles.active} href="/">
                    <a>Início</a>
                 </ActiveLink>
                 <ActiveLink activeClassName={styles.active} href='/posts'>
                    <a>Artigos</a>
                 </ActiveLink>
             </nav>

             <SignInButton />
         </div>
         </header>;
}

export default Header;
