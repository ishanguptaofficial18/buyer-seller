"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Briefcase,
  MapPin,
  DollarSign,
  Lightbulb,
  Users,
  Wallet,
  Award,
  Handshake,
  UserCheck,
  UserX,
} from "lucide-react"
import type { Buyer } from "@/lib/data"
import { toast } from "react-toastify"

interface BuyerProfileProps {
  buyer: Buyer
}

export function BuyerProfile({ buyer }: BuyerProfileProps) {
  const handleInitiateMatch = () => {
    toast.success(
      `Match Initiated! You've initiated a match with ${buyer.name} from ${buyer.company}. They will be notified.`,
    )
    // In a real app, update buyer status or create a deal
  }

  const handleReject = () => {
    toast.info(`Buyer Skipped. You've skipped ${buyer.name}. They will not be notified.`)
    // In a real app, update buyer status or remove from list
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1 h-fit sticky top-20">
        <CardContent className="flex flex-col items-center p-6">
          <Avatar className="h-24 w-24 mb-4">
            <AvatarImage src={buyer.avatar || "/placeholder.svg"} alt={buyer.name} />
            <AvatarFallback className="text-4xl">
              {buyer.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <h2 className="text-2xl font-bold mb-1">{buyer.name}</h2>
          <p className="text-muted-foreground flex items-center gap-1 mb-4">
            <Briefcase className="h-4 w-4" /> {buyer.company}
          </p>
          <p className="text-muted-foreground flex items-center gap-1 mb-6">
            <MapPin className="h-4 w-4" /> {buyer.location}
          </p>

          <div className="flex gap-2 w-full">
            <Button className="flex-1" onClick={handleInitiateMatch}>
              <UserCheck className="mr-2 h-4 w-4" /> Initiate Match
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent" onClick={handleReject}>
              <UserX className="mr-2 h-4 w-4" /> Reject
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <Tabs defaultValue="overview" className="w-full">
          <CardHeader className="pb-0">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="criteria">Criteria</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>
          </CardHeader>
          <CardContent className="p-6">
            <TabsContent value="overview" className="mt-4 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Investment Thesis</h3>
                <p className="text-muted-foreground">{buyer.investmentThesis}</p>
              </div>
              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Key Interests</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Lightbulb className="h-4 w-4 text-primary" />
                      <span>Industries: {buyer.industries.join(", ")}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-primary" />
                      <span>Revenue Target: {buyer.revenueRange}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Handshake className="h-4 w-4 text-primary" />
                      <span>Acquisition Goals: {buyer.acquisitionGoals.join(", ")}</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Funding & Experience</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Wallet className="h-4 w-4 text-primary" />
                      <span>Funding Source: {buyer.fundingSource.join(", ")}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      <span>Acquisition Experience: {buyer.experience}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span>Team Size: {buyer.teamSize}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="criteria" className="mt-4 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Detailed Investment Criteria</h3>
                <p className="text-muted-foreground">
                  Innovate Ventures is primarily interested in SaaS companies with a strong recurring revenue model and
                  a clear path to profitability within 18-24 months post-acquisition. We look for businesses with a
                  minimum of $5M in annual recurring revenue (ARR) and a customer retention rate above 90%.
                </p>
                <p className="text-muted-foreground mt-2">
                  Technologically, we prefer companies utilizing modern tech stacks (e.g., cloud-native, microservices
                  architecture) and those with defensible intellectual property. We are open to both B2B and B2C models,
                  provided there is a scalable business model.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="text-lg font-semibold mb-2">Preferred Deal Structures</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Majority stake acquisitions (70%+)</li>
                  <li>Preference for cash deals, but open to earn-outs for performance incentives</li>
                  <li>Willingness to retain key management for a transition period</li>
                  <li>Flexible on geographic location for remote-first businesses</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="details" className="mt-4 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">About Innovate Ventures</h3>
                <p className="text-muted-foreground">
                  Innovate Ventures is a leading investment firm specializing in acquiring and scaling technology
                  businesses. With a team of seasoned entrepreneurs and M&A experts, we provide not just capital, but
                  also strategic guidance and operational support to help acquired companies reach their full potential.
                  Our portfolio includes successful exits in various tech sectors.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="text-lg font-semibold mb-2">Team Highlights</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>
                    <strong>Lead Partner:</strong> Aman (15+ years in tech M&A)
                  </li>
                  <li>
                    <strong>Operations Lead:</strong> Mark Davis (Former COO of a successful SaaS startup)
                  </li>
                  <li>
                    <strong>Financial Analyst:</strong> Sarah Lee (Expert in tech valuations)
                  </li>
                  <li>Dedicated legal and integration support</li>
                </ul>
              </div>
              <Separator />
              <div>
                <h3 className="text-lg font-semibold mb-2">Why Partner with Innovate Ventures?</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Proven track record of successful acquisitions and growth</li>
                  <li>Deep industry expertise and network</li>
                  <li>Streamlined due diligence and closing process</li>
                  <li>Commitment to preserving company culture and employee well-being</li>
                </ul>
              </div>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  )
}
