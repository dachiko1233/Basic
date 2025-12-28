import React from 'react';
import { Link } from 'react-router-dom';
import Styles from './Button.module.css';

export default function Button({ name }) {
  return (
    <div className={Styles.con}>
      <Link className={Styles.btn} to="/">
        {name}
      </Link>

      <p className={Styles.text}>
        Manage your business.
        <br /> The profssional way
      </p>
    </div>
  );
}
