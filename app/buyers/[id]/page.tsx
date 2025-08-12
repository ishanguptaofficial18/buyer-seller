import { BuyerProfile } from "@/components/buyer-profile"
import { buyers } from "@/lib/data"
import { notFound } from "next/navigation"

interface BuyerProfilePageProps {
  params: {
    id: string
  }
}

export default function BuyerProfilePage({ params }: BuyerProfilePageProps) {
  const buyer = buyers.find((b) => b.id === params.id)

  if (!buyer) {
    notFound()
  }

  return (
    <div className="container py-8">
      <BuyerProfile buyer={buyer} />
    </div>
  )
}
