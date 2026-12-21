"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"

import styles from "./AuthForm.module.css"

type AuthFormProps = {
  mode: "login" | "signup"
}

const content = {
  login: {
    submit: "Log in",
    prompt: "Don't have an account?",
    switchLabel: "Sign up",
    switchHref: "/signup",
    passwordAutoComplete: "current-password",
  },
  signup: {
    submit: "Sign up",
    prompt: "Already have an account?",
    switchLabel: "Log in",
    switchHref: "/login",
    passwordAutoComplete: "new-password",
  },
}

export default function AuthForm({ mode }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false)
  const id = useId()
  const text = content[mode]

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    // placeholder until real authentication exists: never log passwords in production
    console.log({
      mode,
      email: data.get("email"),
      password: data.get("password"),
    })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor={`${id}-email`}>Email</label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor={`${id}-password`}>Password</label>
        <div className={styles.passwordWrap}>
          <input
            id={`${id}-password`}
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete={text.passwordAutoComplete}
            required
            className={styles.input}
          />
          <button
            type="button"
            className={styles.toggle}
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((shown) => !shown)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <button type="submit" className="btn w-full">
        {text.submit}
      </button>

      <p className={styles.switch}>
        {text.prompt} <Link href={text.switchHref}>{text.switchLabel}</Link>
      </p>
    </form>
  )
}
