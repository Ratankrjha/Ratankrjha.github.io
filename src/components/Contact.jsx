import { useState } from 'react'
import { profile } from '../data/portfolio.js'

const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  function change(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '' })
    setStatus('')
  }

  function submit(e) {
    e.preventDefault()
    const next = {}
    Object.keys(empty).forEach((k) => { if (!form[k].trim()) next[k] = `Enter your ${k}.` })
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    setErrors(next)
    if (Object.keys(next).length) return setStatus('')
    const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    setStatus('Your email app should open. Press send there to deliver the message.')
  }

  return (
<section id="contact" className="wrap grid gap-6 md:grid-cols-2 !py-8 md:!py-10">      <div>
        <h2 className="title !mb-0">Let’s Build Something Together.</h2>
        <p className="mt-4 max-w-md text-muted">Have an opportunity, project idea or just want to connect? Feel free to reach out.</p>
        <ul className="mt-8 space-y-2 break-all">
          <li><a className="hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          {profile.github && <li><a className="hover:text-accent" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>}
        </ul>
      </div>
      <form onSubmit={submit} noValidate className="space-y-3">
        {Object.keys(empty).map((k) => {
          const Field = k === 'message' ? 'textarea' : 'input'
          return (
            <label key={k} className="block text-sm capitalize">
              {k}
              <Field name={k} type={k === 'email' ? 'email' : undefined} rows={k === 'message' ? 3 : undefined}
                autoComplete={k === 'name' || k === 'email' ? k : 'off'}
                value={form[k]} onChange={change} aria-invalid={Boolean(errors[k])}
                className="mt-1 w-full border-b border-line bg-transparent py-2 text-base focus:border-accent" />
              {errors[k] && <span className="mt-1 block normal-case text-red-400">{errors[k]}</span>}
            </label>
          )
        })}
        <button type="submit" className="bg-accent px-6 py-3 font-medium text-bg hover:opacity-85">Send Message</button>
        <p role="status" className="text-sm text-muted">{status}</p>
      </form>
    </section>
  )
}
