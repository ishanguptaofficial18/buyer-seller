import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Handshake, TrendingUp, Clock } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { deals } from "@/lib/data"

export default function DashboardPage() {
  const activeDeals = deals.filter((deal) => deal.status !== "Closed" && deal.status !== "Terminated")
  const completedDeals = deals.filter((deal) => deal.status === "Closed")

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Deals</CardTitle>
            <Handshake className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeDeals.length}</div>
            <p className="text-xs text-muted-foreground">Ongoing acquisition processes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Buyer Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">New buyer profiles to review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Deal Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">90 days</div>
            <p className="text-xs text-muted-foreground">Estimated time to close</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">Deals reaching closing stage</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Active Deals</CardTitle>
            <CardDescription>Overview of your ongoing acquisition processes.</CardDescription>
          </CardHeader>
          <CardContent>
            {activeDeals.length > 0 ? (
              <div className="space-y-4">
                {activeDeals.map((deal) => (
                  <div key={deal.id} className="flex items-center justify-between p-3 border rounded-md">
                    <div>
                      <h3 className="font-medium">
                        {deal.businessName} <span className="text-muted-foreground text-sm">with {deal.buyerName}</span>
                      </h3>
                      <p className="text-sm text-muted-foreground">Status: {deal.status}</p>
                      <Progress value={deal.progress} className="h-2 mt-1" />
                    </div>
                    <Link href={`/deals/${deal.id}`} passHref>
                      <Button variant="outline" size="sm">
                        View Deal
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">
                No active deals at the moment.{" "}
                <Link href="/buyers" className="text-primary hover:underline">
                  Browse buyers
                </Link>{" "}
                to initiate a match!
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Buyer Profiles</CardTitle>
            <CardDescription>New buyers who match your criteria.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Mocking a few new buyer profiles */}
              <div className="flex items-center justify-between p-3 border rounded-md">
                <div>
                  <h3 className="font-medium">Tech Innovators LLC</h3>
                  <p className="text-sm text-muted-foreground">Interested in Software, AI. Revenue: $5M - $20M</p>
                </div>
                <Link href="/buyers" passHref>
                  <Button variant="outline" size="sm">
                    Review
                  </Button>
                </Link>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-md">
                <div>
                  <h3 className="font-medium">E-commerce Growth Fund</h3>
                  <p className="text-sm text-muted-foreground">
                    Interested in E-commerce, Consumer Goods. Revenue: $1M - $5M
                  </p>
                </div>
                <Link href="/buyers" passHref>
                  <Button variant="outline" size="sm">
                    Review
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mt-4 text-right">
              <Link href="/buyers" passHref>
                <Button variant="link">View All Buyers</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
