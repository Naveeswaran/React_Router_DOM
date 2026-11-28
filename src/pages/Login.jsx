
function Login() {
  return (
    <section className="page login-page">
      <h1>Login</h1>

      <form className="login-form">
        <input type="email" placeholder="Enter your email" />
        <input type="password" placeholder="Enter your password" />
        <button type="submit">Login</button>
      </form>
    </section>
  )
}

export default Login
