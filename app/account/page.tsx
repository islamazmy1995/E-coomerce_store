import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AccountDashboard } from "@/components/account-dashboard"

export default function AccountPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AccountDashboard />
      </main>
      <Footer />
    </div>
  )
}
