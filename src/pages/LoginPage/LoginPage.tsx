import { type FormEvent, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Container } from '../../components/common/Container'
import { loginUser, selectAuthError, selectAuthStatus, selectIsAuthenticated } from '../../store/auth/authSlice'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import '../AuthPage.css'

type LocationState = {
  from?: {
    pathname?: string
  }
}

export function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const status = useAppSelector(selectAuthStatus)
  const error = useAppSelector(selectAuthError)
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const locationState = location.state as LocationState | null
  const redirectTo = locationState?.from?.pathname ?? '/'

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true })
    }
  }, [isAuthenticated, navigate, redirectTo])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = await dispatch(loginUser({ email, password }))

    if (loginUser.fulfilled.match(result)) {
      navigate(redirectTo, { replace: true })
    }
  }

  return (
    <main className="auth-page">
      <Container>
        <section className="auth-card" aria-labelledby="login-title">
          <h1 id="login-title">Login</h1>
          <p>Sign in to manage your account and continue shopping.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Email
              <input type="email" value={email} autoComplete="email" required onChange={(event) => setEmail(event.target.value)} />
            </label>
            <label>
              Password
              <input type="password" value={password} autoComplete="current-password" required onChange={(event) => setPassword(event.target.value)} />
            </label>

            {error ? <p className="auth-form__error">{error}</p> : null}

            <button type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <p className="auth-card__switch">
            New to SHOP.CO? <Link to="/register">Create an account</Link>
          </p>
        </section>
      </Container>
    </main>
  )
}
