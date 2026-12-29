import { Link } from "react-router";

export default function SignUpForm() {
  return (
    <>
      <h1>Create your account</h1>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>
          Full name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input type="password" name="password" autoComplete="new-password" required />
        </label>
        <button type="submit" disabled>Sign up</button>
        <small>Registration is not available yet.</small>
      </form>
      <p>Already have an account? <Link to="/signin">Sign in</Link></p>
    </>
  );
}
