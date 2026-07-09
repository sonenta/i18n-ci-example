// Intentionally hardcoded, to demonstrate what the i18n CI check catches.
export function SignupForm() {
  return (
    <form>
      <h1>Create your account</h1>
      <input placeholder="Enter your email" />
      <button type="submit">Create account</button>
      <a href="/login">Already have an account?</a>
    </form>
  );
}
