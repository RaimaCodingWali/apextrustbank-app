import { AccountDashboardSection } from './components/AccountDashboardSection'
import { AppShell } from './components/AppShell'
import { ConnectSection } from './components/ConnectSection'
import { FinancialGoalsSection } from './components/FinancialGoalsSection'
import { FinancialServicesSection } from './components/FinancialServicesSection'
import { HeroSection } from './components/HeroSection'
import { LegalFooter } from './components/LegalFooter'
import { NewCustomerPromo } from './components/NewCustomerPromo'
import { WealthManagementSection } from './components/WealthManagementSection'

function App() {
  return (
    <AppShell>
      <HeroSection />
      <AccountDashboardSection />
      <FinancialServicesSection />
      <NewCustomerPromo />
      <WealthManagementSection />
      <FinancialGoalsSection />
      <ConnectSection />
      <LegalFooter />
    </AppShell>
  )
}

export default App
