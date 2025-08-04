// pages/register.js
import Link from 'next/link';
import styles from '../styles/Auth.module.css';

export default function Register() {
  return (
    <div className={styles.container}>
      <h1>Register</h1>
      <form className={styles.form}>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Register</button>
        <p>Already have an account? <Link href="/login">Login here</Link></p>
      </form>
    </div>
  );
}
