import { useState, type FormEvent } from 'react'

function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // For this class project, the form does not contact an actual server.
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label" htmlFor="name">Name</label>
        <input className="form-control" id="name" name="name" placeholder="Your name" required />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="email">Email address</label>
        <input type="email" className="form-control" id="email" name="email" placeholder="Your email" required />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="message">Message</label>
        <textarea className="form-control" id="message" name="message" rows={5} placeholder="Which soccer player inspires you?" required />
      </div>
      <button type="submit" className="btn btn-success px-4">Submit</button>
      {sent && <div role="status" className="alert alert-success mt-3 mb-0">Thanks! Your form was submitted in this demo. No email was sent.</div>}
    </form>
  )
}

export default ContactForm
