import { DealWorkflow } from "@/components/deal-workflow"
import { deals } from "@/lib/data"
import { notFound } from "next/navigation"

interface DealDetailsPageProps {
  params: {
    id: string
  }
}

export default function DealDetailsPage({ params }: DealDetailsPageProps) {
  const deal = deals.find((d) => d.id === params.id)

  if (!deal) {
    notFound()
  }

  return (
    <div className="container py-8">
      <DealWorkflow deal={deal} />
    </div>
  )
}
