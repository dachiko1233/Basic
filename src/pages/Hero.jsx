import Styles from './Hero.module.css';
import Button from '../components/Button';
import NavBar from '../components/NavBar';
import Number from '../components/Number';
import Item from '../components/Item';
const image =
  'https://plus.unsplash.com/premium_photo-1683120730432-b5ea74bd9047?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

export default function Hero() {
  return (
    <main>
      <NavBar />
      <section className={Styles.section}>
        <div className={Styles.herogrid}>
          <div className={Styles.textbox}>
            <h1 className={Styles.title}>
              <span className={Styles.bold}>Building Bridges</span> <br />
              Between You And <br /> Customers
            </h1>

            <p className={Styles.text}>
              Business ideas at the price. Challenge evrything. keeping <br />
              advertising standards high. Reserch based advetising for the bulls
            </p>

            <Button name="Get Started" />
          </div>
          <div className={Styles.imgbox}>
            <img className={Styles.img} src={image} alt="office" />

            <div>
              <Number />
            </div>
          </div>
        </div>
        <Item />
      </section>
    </main>
  );
}
