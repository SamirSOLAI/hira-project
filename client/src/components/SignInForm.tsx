import { Link } from "react-router";

export default function SignInForm() {
  return (
    <>
      <h1>Welcome back</h1>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>
          Email address
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input type="password" name="password" autoComplete="current-password" required />
        </label>
        <button type="submit" disabled>Sign in</button>
        <small>Sign-in is not available yet.</small>
      </form>
      <p>New to Hira? <Link to="/signup">Create an account</Link></p>
    </>
  );
}
