"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Briefcase, MapPin, DollarSign, Lightbulb, Users, ArrowRight } from "lucide-react"
import Link from "next/link"
import type { Buyer } from "@/lib/data"
import { toast } from "react-toastify"

interface BuyerCardProps {
  buyer: Buyer
}

export function BuyerCard({ buyer }: BuyerCardProps) {
  const handleAccept = () => {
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
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-center gap-4 pb-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={buyer.avatar || "/placeholder.svg"} alt={buyer.name} />
          <AvatarFallback>
            {buyer.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="text-xl">{buyer.name}</CardTitle>
          <CardDescription className="flex items-center gap-1">
            <Briefcase className="h-4 w-4" /> {buyer.company}
          </CardDescription>
          <CardDescription className="flex items-center gap-1">
            <MapPin className="h-4 w-4" /> {buyer.location}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium">Revenue Target:</span> {buyer.revenueRange}
        </div>
        <div className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium">Industries:</span> {buyer.industries.join(", ")}
        </div>
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium">Team Size:</span> {buyer.teamSize}
        </div>
        <p className="text-muted-foreground line-clamp-3 mt-2">
          <span className="font-medium text-foreground">Investment Thesis:</span> {buyer.investmentThesis}
        </p>
      </CardContent>
      <CardFooter className="flex justify-between gap-2 pt-4">
        <Button variant="outline" onClick={handleReject} className="flex-1 bg-transparent">
          Reject
        </Button>
        <Button onClick={handleAccept} className="flex-1">
          Initiate Match
        </Button>
        <Link href={`/buyers/${buyer.id}`} passHref>
          <Button variant="ghost" size="icon">
            <ArrowRight className="h-5 w-5" />
            <span className="sr-only">View full profile</span>
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
