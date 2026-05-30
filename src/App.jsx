import './App.css'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'
import { useState } from 'react'

const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters'),

  lastname: z
    .string()
    .min(6, 'Lastname must be at least 6 characters'),

  email: z
    .string()
    .email('Please enter a valid email'),

  password: z
    .string()
    .min(6, 'Password must be at least 6 characters'),
})

function App() {
const { width, height } = useWindowSize()
const [showConfetti, setShowConfetti] = useState(false)
const [submitted, setSubmitted] = useState(false)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  })

const onSubmit = (data) => {
  console.log(data)

  setShowConfetti(true)
  setSubmitted(true)

  setTimeout(() => {
    setShowConfetti(false)
  }, 6000)
}
 return (
  <>
  
      {showConfetti && (
      <Confetti
        width={width}
        height={height}
        recycle={false}
        numberOfPieces={3000}
      />
    )}

  
  
  
  
  <div className="container">

    <div className="left_side">
      <h1>
        Learn to code by watching others
      </h1>

      <p>
        See how experienced developers solve problems in real-time.
        Watching scripted tutorials is great, but understanding how
        developers think is invaluable.
      </p>
    </div>

    <div className="right_side">

      <div className="trial_box">
        <em>Try it free 7 days</em> then $20/mo. thereafter
      </div>
  {submitted ? (
      <div className="success_message">
        <div className="success_icon">
          <svg viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1>You're all set!</h1>
        <div className="success_divider"></div>
        <p>Your account has been created successfully.<br />Your free 7-day trial starts now.</p>
        <button className="success_back_btn">Start learning</button>
      </div>
    ) : (
      <section className="input_section">

        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="input_group">
            <input
              type="text"
              placeholder="First Name"
              className={errors.name ? 'error_input' : ''}
              {...register('name')}
            />

            {errors.name && (
              <p className="error_text">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="input_group">
            <input
              type="text"
              placeholder="Last Name"
              className={errors.lastname ? 'error_input' : ''}
              {...register('lastname')}
            />

            {errors.lastname && (
              <p className="error_text">
                {errors.lastname.message}
              </p>
            )}
          </div>

          <div className="input_group">
            <input
              type="email"
              placeholder="Email Address"
              className={errors.email ? 'error_input' : ''}
              {...register('email')}
            />

            {errors.email && (
              <p className="error_text">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="input_group">
            <input
              type="password"
              placeholder="Password"
              className={errors.password ? 'error_input' : ''}
              {...register('password')}
            />

            {errors.password && (
              <p className="error_text">
                {errors.password.message}
              </p>
            )}
          </div>

          <button type="submit">
            Claim Your Free Trial
          </button>

          <p className="terms">
            By clicking the button, you are agreeing to our
            <span> Terms and Services</span>
          </p>

        </form>

      </section>)}

    </div>

      </div>
    
  </>
)
}

export default App