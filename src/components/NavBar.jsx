import React from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';
import Styles from './NavBar.module.css';
import Sign from '../pages/Sign';

export default function NavBar() {
  return (
    <header className={Styles.nav}>
      <Logo />
      <nav>
        <ul>
          <li>
            <NavLink className={Styles.navlink} to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink className={Styles.navlink} to="/">
              Service
            </NavLink>
          </li>
          <li>
            <NavLink className={Styles.navlink} to="/">
              Pages
            </NavLink>
          </li>

          <li>
            <NavLink className={Styles.navlink} to="/">
              Contact Us
            </NavLink>
          </li>
        </ul>
      </nav>

      <NavLink className={Styles.btn} to="/signin" elment={<Sign />}>
        Sign in
      </NavLink>
    </header>
  );
}
