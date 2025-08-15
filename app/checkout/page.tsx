import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CheckoutForm } from "@/components/checkout-form"

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="bg-muted/20 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">Checkout</h1>
            <p className="text-lg text-muted-foreground">Complete your luxury timepiece purchase</p>
          </div>
        </div>
        <CheckoutForm />
      </main>
      <Footer />
    </div>
  )
}
