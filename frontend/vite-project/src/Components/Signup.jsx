import { useState } from 'react'
import '../style/signup.css'

function Signup() {
	const [mode, setMode] = useState('signup')
	const [message, setMessage] = useState('')
	const isSignup = mode === 'signup'

	function handleSubmit(event) {
		event.preventDefault()
		setMessage('Authentication is not connected yet.')
	}

	function changeMode(nextMode) {
		setMode(nextMode)
		setMessage('')
	}

	return (
		<main className="auth-page">
			<section className="auth-intro" aria-label="Taskflow introduction">
				<a className="auth-brand" href="/">taskflow<span>.</span></a>
				<div className="auth-intro-copy">
					<p className="auth-eyebrow">MAKE ROOM FOR WHAT MATTERS</p>
					<h1>One clear step at a time.</h1>
					<p className="auth-description">A calmer place to collect your tasks, focus your day, and keep moving.</p>
				</div>
				<p className="auth-footnote">YOUR DAY, IN GOOD ORDER.</p>
			</section>

			<section className="auth-form-side" aria-labelledby="auth-title">
				<div className="auth-form-wrap">
					<div className="auth-mode-switch" role="tablist" aria-label="Account access">
						<button
							className={isSignup ? 'is-active' : ''}
							id="signup-tab"
							type="button"
							role="tab"
							aria-selected={isSignup}
							aria-controls="auth-panel"
							onClick={() => changeMode('signup')}
						>
							Sign up
						</button>
						<button
							className={!isSignup ? 'is-active' : ''}
							id="login-tab"
							type="button"
							role="tab"
							aria-selected={!isSignup}
							aria-controls="auth-panel"
							onClick={() => changeMode('login')}
						>
							Log in
						</button>
					</div>

					<div id="auth-panel" role="tabpanel" aria-labelledby={isSignup ? 'signup-tab' : 'login-tab'}>
						<p className="auth-form-eyebrow">{isSignup ? 'GET STARTED' : 'WELCOME BACK'}</p>
						<h2 id="auth-title">{isSignup ? 'Create your account' : 'Good to see you again'}</h2>
						<p className="auth-form-description">
							{isSignup ? 'Start making space for the work that matters.' : 'Sign in to pick up where you left off.'}
						</p>

						<form className="auth-form" onSubmit={handleSubmit}>
							{isSignup && (
								<div className="auth-field">
									<label htmlFor="auth-name">Your name</label>
									<input autoComplete="name" id="auth-name" name="name" placeholder="Alex Morgan" required />
								</div>
							)}
							<div className="auth-field">
								<label htmlFor="auth-email">Email address</label>
								<input autoComplete="email" id="auth-email" name="email" placeholder="you@example.com" required type="email" />
							</div>
							<div className="auth-field">
								<label htmlFor="auth-password">Password</label>
								<input
									autoComplete={isSignup ? 'new-password' : 'current-password'}
									id="auth-password"
									minLength="8"
									name="password"
									placeholder="At least 8 characters"
									required
									type="password"
								/>
							</div>

							{!isSignup && (
								<label className="auth-remember">
									<input type="checkbox" name="remember" />
									<span>Keep me signed in</span>
								</label>
							)}

							<button className="auth-submit" type="submit">{isSignup ? 'Create account' : 'Log in'}<span aria-hidden="true">&#8594;</span></button>
							{message && <p className="auth-message" role="status">{message}</p>}
						</form>

						<p className="auth-switch-copy">
							{isSignup ? 'Already have an account?' : 'New to taskflow?'}{' '}
							<button type="button" onClick={() => changeMode(isSignup ? 'login' : 'signup')}>
								{isSignup ? 'Log in' : 'Create an account'}
							</button>
						</p>
					</div>
				</div>
			</section>
		</main>
	)
}

export default Signup
