import React from 'react';
import { Link } from 'react-router-dom';
import Styles from './Hero.module.css';
import Button from '../components/Button';
const image =
  'https://plus.unsplash.com/premium_photo-1683120730432-b5ea74bd9047?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

export default function Hero() {
  return (
    <section className={Styles.section}>
      <div className={Styles.herogrid}>
        <div className={Styles.textbox}>
          <h1 className={Styles.title}>
            <span>Building Bridges</span> <br />
            Between You And <br /> Costomers
          </h1>

          <p className={Styles.text}>
            Biusiness ideos at the price. Challeng evrything. keeping <br />
            advertising standards high. Reserch based advetising for the bulls
          </p>

          <div>
            <Button />
          </div>
        </div>
        <div className={Styles.imgbox}>
          <img className={Styles.img} src={image} alt="office" />
        </div>
      </div>
    </section>
  );
}
