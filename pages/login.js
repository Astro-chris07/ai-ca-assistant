import styles from '../styles/Auth.module.css';

export default function Login() {
  return (
    <div className={styles.container}>
      <form className={styles.form}>
        <input className={styles.input} type="email" placeholder="Email" />
        <input className={styles.input} type="password" placeholder="Password" />
        <button className={styles.button} type="submit">Login</button>
      </form>
    </div>
  );
}
