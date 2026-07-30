import { useState, type ComponentType, type SVGProps } from 'react'
import {
  AutoLoansIcon,
  CalendarIcon,
  CheckingIcon,
  CreditCardsIcon,
  HomeLoansIcon,
  InvestingIcon,
  SavingsIcon,
  SmallBusinessIcon,
  StudentBankingIcon,
} from './BankingServiceIcons'
import { AutoLoansModal } from './AutoLoansModal'
import { CheckingAccountModal } from './CheckingAccountModal'
import { CreditCardsModal } from './CreditCardsModal'
import { HomeLoansModal } from './HomeLoansModal'
import { InvestingModal } from './InvestingModal'
import { SavingsAccountModal } from './SavingsAccountModal'
import { ScheduleAppointmentModal } from './ScheduleAppointmentModal'
import { SmallBusinessModal } from './SmallBusinessModal'
import { StudentBankingModal } from './StudentBankingModal'

type Service = {
  label: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
  onClick?: () => void
}

function ServiceTile({ label, Icon, onClick }: Service) {
  return (
    <button
      type="button"
      className="flex flex-col items-center gap-2 rounded-xl px-2 py-4 text-center transition-colors hover:bg-navy/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
      onClick={onClick}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eef1f7] text-navy">
        <Icon className="h-7 w-7" />
      </span>
      <span className="text-[13px] font-semibold leading-tight text-navy">
        {label}
      </span>
    </button>
  )
}

export function FinancialServicesSection() {
  const [checkingOpen, setCheckingOpen] = useState(false)
  const [savingsOpen, setSavingsOpen] = useState(false)
  const [creditCardsOpen, setCreditCardsOpen] = useState(false)
  const [homeLoansOpen, setHomeLoansOpen] = useState(false)
  const [autoLoansOpen, setAutoLoansOpen] = useState(false)
  const [smallBusinessOpen, setSmallBusinessOpen] = useState(false)
  const [investingOpen, setInvestingOpen] = useState(false)
  const [studentBankingOpen, setStudentBankingOpen] = useState(false)
  const [appointmentOpen, setAppointmentOpen] = useState(false)

  const services: Service[] = [
    {
      label: 'Checking',
      Icon: CheckingIcon,
      onClick: () => setCheckingOpen(true),
    },
    {
      label: 'Savings & CDs',
      Icon: SavingsIcon,
      onClick: () => setSavingsOpen(true),
    },
    {
      label: 'Credit Cards',
      Icon: CreditCardsIcon,
      onClick: () => setCreditCardsOpen(true),
    },
    {
      label: 'Home Loans',
      Icon: HomeLoansIcon,
      onClick: () => setHomeLoansOpen(true),
    },
    {
      label: 'Auto Loans',
      Icon: AutoLoansIcon,
      onClick: () => setAutoLoansOpen(true),
    },
    {
      label: 'Small Business',
      Icon: SmallBusinessIcon,
      onClick: () => setSmallBusinessOpen(true),
    },
    {
      label: 'Investing',
      Icon: InvestingIcon,
      onClick: () => setInvestingOpen(true),
    },
    {
      label: 'Banking for students',
      Icon: StudentBankingIcon,
      onClick: () => setStudentBankingOpen(true),
    },
  ]

  return (
    <>
      <section className="bg-white px-4 py-8" aria-labelledby="services-heading">
        <h2 id="services-heading" className="sr-only">
          Banking services
        </h2>

        <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
          {services.map((service) => (
            <li key={service.label}>
              <ServiceTile {...service} />
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-navy/20 bg-white px-2 py-3 text-[13px] font-semibold leading-tight text-navy transition-colors hover:border-navy/35 hover:bg-navy/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            onClick={() => setAppointmentOpen(true)}
          >
            <CalendarIcon className="shrink-0 text-navy" />
            Schedule an appointment
          </button>
        </div>
      </section>

      <CheckingAccountModal
        open={checkingOpen}
        onClose={() => setCheckingOpen(false)}
      />

      <SavingsAccountModal
        open={savingsOpen}
        onClose={() => setSavingsOpen(false)}
      />

      <CreditCardsModal
        open={creditCardsOpen}
        onClose={() => setCreditCardsOpen(false)}
      />

      <HomeLoansModal
        open={homeLoansOpen}
        onClose={() => setHomeLoansOpen(false)}
      />

      <AutoLoansModal
        open={autoLoansOpen}
        onClose={() => setAutoLoansOpen(false)}
      />

      <SmallBusinessModal
        open={smallBusinessOpen}
        onClose={() => setSmallBusinessOpen(false)}
      />

      <InvestingModal
        open={investingOpen}
        onClose={() => setInvestingOpen(false)}
      />

      <StudentBankingModal
        open={studentBankingOpen}
        onClose={() => setStudentBankingOpen(false)}
      />

      <ScheduleAppointmentModal
        open={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
      />
    </>
  )
}
