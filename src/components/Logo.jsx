import React from 'react';
import { Link } from 'react-router-dom';
import Styles from './Logo.module.css';

export default function Logo() {
  return (
    <Link className={Styles.link} to="/">
      <h1 className={Styles.logo}>Survy</h1>
    </Link>
  );
}
