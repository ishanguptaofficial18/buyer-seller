import { BuyerCard } from "@/components/buyer-card"
import { buyers } from "@/lib/data"

export default function BuyersPage() {
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-6">Browse Potential Buyers</h1>
      <p className="text-muted-foreground mb-8">
        Review buyer profiles and initiate contact with those who are a great fit for your business.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {buyers.map((buyer) => (
          <BuyerCard key={buyer.id} buyer={buyer} />
        ))}
      </div>
    </div>
  )
}
