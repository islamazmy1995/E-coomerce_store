import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Gift, Clock, Shield } from "lucide-react"

export function NewsletterSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="luxury-border bg-card/80 backdrop-blur">
          <CardContent className="p-8 md:p-12">
            <div className="text-center mb-8">
              <Mail className="h-12 w-12 text-accent mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
                Join the Inner Circle
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Be the first to discover new arrivals, exclusive collections, and receive insider access to limited
                editions.
              </p>
            </div>

            <div className="max-w-md mx-auto mb-8">
              <div className="flex space-x-2">
                <Input type="email" placeholder="Enter your email address" className="flex-1 bg-background/50" />
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-6">Subscribe</Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                No spam, unsubscribe at any time. We respect your privacy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <Gift className="h-8 w-8 text-accent mb-2" />
                <h3 className="font-semibold text-foreground mb-1">Exclusive Offers</h3>
                <p className="text-sm text-muted-foreground">Member-only discounts and early access</p>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="h-8 w-8 text-accent mb-2" />
                <h3 className="font-semibold text-foreground mb-1">New Arrivals</h3>
                <p className="text-sm text-muted-foreground">First to know about latest collections</p>
              </div>
              <div className="flex flex-col items-center">
                <Shield className="h-8 w-8 text-accent mb-2" />
                <h3 className="font-semibold text-foreground mb-1">Expert Insights</h3>
                <p className="text-sm text-muted-foreground">Watch care tips and industry news</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
