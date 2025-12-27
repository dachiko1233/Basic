import React from 'react';
import Styles from './Number.module.css';

export default function Number() {
  return (
    <div className={Styles.num}>
      <div>
        <span>450+</span>
        <p>Projects Done</p>
      </div>
      <div>
        <span>1.5K+</span>
        <p>Active Users</p>
      </div>
      <div>
        <span>850+</span>
        <p>Live impacted</p>
      </div>
      <div>
        <span>10K+</span>
        <p>Satisfied Clients</p>
      </div>
    </div>
  );
}
