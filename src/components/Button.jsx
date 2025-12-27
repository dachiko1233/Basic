import React from 'react';
import { Link } from 'react-router-dom';
import Styles from './Button.module.css';

export default function Button() {
  return (
    <div className={Styles.con}>
      <Link className={Styles.btn} to="/">
        Get Started
      </Link>

      <p className={Styles.text}>
        Manage your business.
        <br /> The profssional way
      </p>

      <div className={Styles.icons}>
        <span>
          <ion-icon
            className={Styles.icon}
            name="share-social-outline"
          ></ion-icon>
        </span>
        <span>
          <ion-icon className={Styles.icon} name="navigate-outline"></ion-icon>
        </span>
      </div>
    </div>
  );
}
