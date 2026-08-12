import { type FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container } from '../../components/common/Container'
import { registerUser, selectAuthError, selectAuthStatus, selectIsAuthenticated } from '../../store/auth/authSlice'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import '../AuthPage.css'

export function RegisterPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const status = useAppSelector(selectAuthStatus)
  const error = useAppSelector(selectAuthError)
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [formError, setFormError] = useState<string | undefined>()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, navigate])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (password !== confirmPassword) {
      setFormError('Passwords do not match.')
      return
    }

    setFormError(undefined)
    const result = await dispatch(registerUser({ name, email, password }))

    if (registerUser.fulfilled.match(result)) {
      navigate('/', { replace: true })
    }
  }

  return (
    <main className="auth-page">
      <Container>
        <section className="auth-card" aria-labelledby="register-title">
          <h1 id="register-title">Create Account</h1>
          <p>Register to save your account session for the next phases.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input type="text" value={name} autoComplete="name" required onChange={(event) => setName(event.target.value)} />
            </label>
            <label>
              Email
              <input type="email" value={email} autoComplete="email" required onChange={(event) => setEmail(event.target.value)} />
            </label>
            <label>
              Password
              <input type="password" value={password} autoComplete="new-password" minLength={6} required onChange={(event) => setPassword(event.target.value)} />
            </label>
            <label>
              Confirm password
              <input
                type="password"
                value={confirmPassword}
                autoComplete="new-password"
                minLength={6}
                required
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </label>

            {formError || error ? <p className="auth-form__error">{formError ?? error}</p> : null}

            <button type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Creating account...' : 'Register'}
            </button>
          </form>

          <p className="auth-card__switch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </section>
      </Container>
    </main>
  )
}
