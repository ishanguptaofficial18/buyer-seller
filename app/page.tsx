import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, Users, Handshake, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 md:p-8 bg-gradient-to-br from-background to-muted">
      <div className="text-center max-w-3xl space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          Modernizing Business Acquisitions
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          AcquireFlow flips the script, empowering sellers to connect with the right buyers and guiding both parties
          through a streamlined, AI-enhanced acquisition journey.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/onboarding/seller" passHref>
            <Button size="lg" className="px-8 py-3 text-lg">
              I&apos;m a Seller <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/onboarding/buyer" passHref>
            <Button size="lg" variant="outline" className="px-8 py-3 text-lg bg-transparent">
              I&apos;m a Buyer <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      <section className="grid md:grid-cols-3 gap-8 mt-16 max-w-5xl w-full">
        <Card className="text-center p-6">
          <CardHeader>
            <Briefcase className="h-12 w-12 text-primary mx-auto mb-4" />
            <CardTitle>Seller-Initiated Matches</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Sellers take control, browsing qualified buyer profiles and initiating contact, ensuring a better fit from
              the start.
            </CardDescription>
          </CardContent>
        </Card>
        <Card className="text-center p-6">
          <CardHeader>
            <Users className="h-12 w-12 text-primary mx-auto mb-4" />
            <CardTitle>Streamlined Workflows</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              From NDA to closing, our platform guides you through each step with clear tasks and centralized document
              management.
            </CardDescription>
          </CardContent>
        </Card>
        <Card className="text-center p-6">
          <CardHeader>
            <Handshake className="h-12 w-12 text-primary mx-auto mb-4" />
            <CardTitle>AI-Powered Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Leverage AI tools like our financial document analyzer to gain quick insights and accelerate due
              diligence.
            </CardDescription>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
