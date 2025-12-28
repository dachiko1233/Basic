import React from 'react';
import Styles from './Item.module.css';

const image =
  'https://plus.unsplash.com/premium_photo-1672126955285-85f9b04c6ab9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGJhbG9vbnxlbnwwfHwwfHx8MA%3D%3D';
export default function Item() {
  return (
    <section>
      <div className={Styles.box}>
        <div>
          <img src={image} className={Styles.img} />
        </div>
        <div>
          <h3>Web Desing</h3>
          <p>
            Web desing usually refers to the user experience ospects of website
            development rather than software devevelopment
          </p>
        </div>
        <div>
          <h3>Digital Transformation</h3>
          <p>
            Digital transformation is the poration of computer-bosed
            technologies into an orgonization's products. processes and strag
          </p>
        </div>
      </div>
    </section>
  );
}
