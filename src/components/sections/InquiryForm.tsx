import clsx from 'clsx'
import { useId, useState, type FormEvent, type InputHTMLAttributes } from 'react'
import { Button } from '@/components/ui/Button'
import { contact } from '@/data/company'
import { projects } from '@/data/projects'

interface InquiryFormProps {
  defaultProject?: string
}

const buildMailto = (data: FormData) => {
  const field = (key: string) => String(data.get(key) ?? '').trim()
  const project = field('project')
  const subject = project ? `Enquiry about ${project}` : 'Enquiry from bamaconrealestate.et'
  const body = [
    `Name: ${field('name')}`,
    `Phone: ${field('phone')}`,
    `Email: ${field('email')}`,
    project ? `Project: ${project}` : '',
    '',
    field('message'),
  ].join('\n')
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function InquiryForm({ defaultProject = '' }: InquiryFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.location.href = buildMailto(new FormData(event.currentTarget))
    setIsSubmitted(true)
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
      <Field label="Full name" name="name" autoComplete="name" required />
      <Field label="Phone number" name="phone" type="tel" autoComplete="tel" required />
      <Field label="Email address" name="email" type="email" autoComplete="email" className="sm:col-span-2" />
      <SelectField label="Interested in" name="project" defaultValue={defaultProject} />
      <TextAreaField label="Message" name="message" />
      <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
        <Button type="submit" variant="dark">
          Send enquiry
        </Button>
        <p className="text-sm text-ink/55" aria-live="polite">
          {isSubmitted ? 'Your email app should now be open with your enquiry ready to send.' : `Or call our hotline on ${contact.hotline}.`}
        </p>
      </div>
    </form>
  )
}

const inputClasses =
  'peer w-full border-b border-ink/20 bg-transparent pt-6 pb-3 text-lg outline-none transition-colors placeholder:text-transparent focus:border-ink'
const labelClasses =
  'pointer-events-none absolute top-6 left-0 text-ink/50 transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:tracking-[0.18em] peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:tracking-[0.18em] peer-[:not(:placeholder-shown)]:uppercase'

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  name: string
}

function Field({ label, name, className, type = 'text', ...props }: FieldProps) {
  const id = useId()
  return (
    <div className={clsx('relative', className)}>
      <input id={id} name={name} type={type} placeholder={label} className={inputClasses} {...props} />
      <label htmlFor={id} className={labelClasses}>
        {label}
      </label>
    </div>
  )
}

function SelectField({ label, name, defaultValue }: { label: string; name: string; defaultValue: string }) {
  const id = useId()
  return (
    <div className="relative sm:col-span-2">
      <label htmlFor={id} className="eyebrow block text-ink/50">
        {label}
      </label>
      <select id={id} name={name} defaultValue={defaultValue} className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 text-lg outline-none focus:border-ink">
        <option value="">Any project</option>
        {projects.map((project) => (
          <option key={project.slug} value={project.name}>
            {project.name}
          </option>
        ))}
      </select>
    </div>
  )
}

function TextAreaField({ label, name }: { label: string; name: string }) {
  const id = useId()
  return (
    <div className="relative sm:col-span-2">
      <textarea id={id} name={name} rows={4} placeholder={label} className={clsx(inputClasses, 'resize-none')} />
      <label htmlFor={id} className={labelClasses}>
        {label}
      </label>
    </div>
  )
}
