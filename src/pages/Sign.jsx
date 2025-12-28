import React, { useState } from 'react';
import Styles from './Sign.module.css';
import { Link } from 'react-router-dom';

const image =
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

export default function Sign() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function handleShowPassword() {
    setShowPassword((prev) => !prev);
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log({
      email,
      password,
      remember,
    });
  }
  return (
    <section className={Styles.sec}>
      <div className={Styles.con}>
        <img className={Styles.image} src={image} alt="Happy people" />

        <div className={Styles.content}>
          <h2 className={Styles.title}>Welcome Back to Realnest!</h2>
          <span className={Styles.subtitle}>Sign in your account</span>

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className={Styles.pass}>
              <label htmlFor="password">Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                className={Styles.passw}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className={Styles.eyebtn}
                onClick={handleShowPassword}
              >
                <ion-icon
                  class={Styles.icon}
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                />
              </button>
            </div>

            <div className={Styles.rem}>
              <div className={Styles.check}>
                <input
                  type="checkbox"
                  id="check"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <label htmlFor="check">Remember me</label>
              </div>

              <Link to="/">Forgot password?</Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
