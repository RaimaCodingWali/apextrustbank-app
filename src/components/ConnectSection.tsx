import { useState, type ComponentType, type SVGProps } from 'react'
import {
  CalendarIcon,
  ContactIcon,
  HelpCenterIcon,
  LocationPinIcon,
} from './BankingServiceIcons'
import { BranchLocatorModal } from './BranchLocatorModal'
import { ContactSupportModal } from './ContactSupportModal'
import { HelpCenterModal } from './HelpCenterModal'
import { ScheduleAppointmentModal } from './ScheduleAppointmentModal'

type ConnectItem = {
  label: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
  onClick?: () => void
}

export function ConnectSection() {
  const [appointmentOpen, setAppointmentOpen] = useState(false)
  const [locatorOpen, setLocatorOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)

  const connectItems: ConnectItem[] = [
    {
      label: 'Schedule an appointment',
      Icon: CalendarIcon,
      onClick: () => setAppointmentOpen(true),
    },
    {
      label: 'Find a location',
      Icon: LocationPinIcon,
      onClick: () => setLocatorOpen(true),
    },
    {
      label: 'Contact us',
      Icon: ContactIcon,
      onClick: () => setContactOpen(true),
    },
    {
      label: 'Help center',
      Icon: HelpCenterIcon,
      onClick: () => setHelpOpen(true),
    },
  ]

  return (
    <>
      <section
        className="bg-white px-4 pb-8 pt-10"
        aria-labelledby="connect-heading"
      >
        <h2
          id="connect-heading"
          className="text-[1.65rem] font-semibold leading-tight tracking-tight text-navy"
        >
          Connect with us
        </h2>

        <ul className="mt-6 flex flex-col gap-3">
          {connectItems.map(({ label, Icon, onClick }) => (
            <li key={label}>
              <button
                type="button"
                className="flex w-full min-h-[3.75rem] items-center gap-4 rounded-xl border border-navy/6 bg-white px-4 py-4 text-left shadow-[0_2px_12px_rgba(1,33,105,0.08)] transition-colors hover:border-navy/12 hover:bg-navy/[0.02] active:bg-navy/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                onClick={onClick}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eef1f7] text-navy">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="text-base font-semibold leading-snug text-navy">
                  {label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <ScheduleAppointmentModal
        open={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
      />

      <BranchLocatorModal
        open={locatorOpen}
        onClose={() => setLocatorOpen(false)}
      />

      <ContactSupportModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <HelpCenterModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </>
  )
}
