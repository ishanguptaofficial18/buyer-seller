import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { deals, dealStages } from "@/lib/data"
import { Hourglass } from "lucide-react"
import { cn } from "@/lib/utils"

export default function DealsPage() {
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-6">My Deals</h1>
      <p className="text-muted-foreground mb-8">
        Track the progress of all your ongoing and completed acquisition processes.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {deals.map((deal) => {
          const currentStageIndex = dealStages.findIndex((stage) => stage.name === deal.status)
          const Icon = dealStages[currentStageIndex]?.icon || Hourglass
          const isClosed = deal.status === "Closed"
          const isTerminated = deal.status === "Terminated"

          return (
            <Card
              key={deal.id}
              className={cn(
                "flex flex-col",
                isClosed && "border-primary/50 bg-primary/5",
                isTerminated && "border-destructive/50 bg-destructive/5",
              )}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{deal.businessName}</CardTitle>
                  <Icon
                    className={cn(
                      "h-6 w-6",
                      isClosed && "text-primary",
                      isTerminated && "text-destructive",
                      !isClosed && !isTerminated && "text-muted-foreground",
                    )}
                  />
                </div>
                <CardDescription>
                  {deal.buyerName} &rarr; {deal.sellerName}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Current Status: <span className="font-medium text-foreground">{deal.status}</span>
                  </p>
                  <Progress value={deal.progress} className="h-2" />
                  <p className="text-xs text-muted-foreground">{deal.progress}% Complete</p>
                </div>
              </CardContent>
              <div className="p-6 pt-0 border-t">
                <Link href={`/deals/${deal.id}`} passHref>
                  <Button className="w-full mt-4">View Deal Details</Button>
                </Link>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
