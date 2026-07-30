import { useEffect, useId, useRef, useState, type FormEvent } from 'react'

const appointmentTypes = [
  'New account opening',
  'Mortgage consultation',
  'Investment review',
  'Small business banking',
  'Student banking guidance',
  'General banking support',
]

const timeSlots = [
  '9:00 AM',
  '10:30 AM',
  '12:00 PM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
]

const locations = [
  'Uptown Charlotte Financial Center',
  'South End Community Branch',
  'Advisor — Sarah Mitchell, CFP®',
  'Advisor — James Carter, Mortgage Specialist',
  'Video appointment — ApexTrust Client Portal',
]

const inputClassName =
  'mt-2 w-full rounded-lg border border-navy/20 bg-white px-3 py-3 text-base text-navy shadow-sm outline-none transition-[border-color,box-shadow] focus:border-navy focus:ring-2 focus:ring-navy/15'

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

type ScheduleAppointmentModalProps = {
  open: boolean
  onClose: () => void
}

export function ScheduleAppointmentModal({
  open,
  onClose,
}: ScheduleAppointmentModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) {
      setSubmitted(false)
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      className={`fixed inset-0 z-[60] flex justify-center transition-opacity duration-300 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        className="absolute inset-0 bg-navy/60 backdrop-blur-[2px]"
        aria-label="Close appointment scheduling"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="schedule-appointment-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex h-full w-full max-w-lg flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-navy/10 bg-navy px-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
              Book a visit
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              Schedule an appointment
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          {submitted ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <p className="text-lg font-semibold text-emerald-900">
                Appointment request received
              </p>
              <p className="mt-2 text-sm leading-relaxed text-emerald-900/75">
                A confirmation email with your appointment details will arrive
                shortly.
              </p>
              <button
                type="button"
                className="mt-6 w-full rounded-full bg-navy py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                onClick={onClose}
              >
                Return to dashboard
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="appointment-type"
                  className="block text-sm font-semibold text-navy"
                >
                  Appointment type
                </label>
                <select
                  id="appointment-type"
                  name="appointmentType"
                  required
                  className={inputClassName}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {appointmentTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="appointment-date"
                  className="block text-sm font-semibold text-navy"
                >
                  Preferred date
                </label>
                <input
                  id="appointment-date"
                  name="appointmentDate"
                  type="date"
                  required
                  min="2026-07-30"
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="appointment-time"
                  className="block text-sm font-semibold text-navy"
                >
                  Preferred time
                </label>
                <select
                  id="appointment-time"
                  name="appointmentTime"
                  required
                  className={inputClassName}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a time
                  </option>
                  {timeSlots.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="appointment-location"
                  className="block text-sm font-semibold text-navy"
                >
                  Branch or advisor
                </label>
                <select
                  id="appointment-location"
                  name="appointmentLocation"
                  required
                  className={inputClassName}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a location or advisor
                  </option>
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-navy py-3.5 text-base font-semibold text-white shadow-md transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                Confirm appointment
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  )
}
