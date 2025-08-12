"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, DollarSign, Lightbulb, Users, Clock, Package, Tag, Building2 } from "lucide-react"
import type { Seller } from "@/lib/data"

interface SellerProfileProps {
  seller: Seller
}

export function SellerProfile({ seller }: SellerProfileProps) {
  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1 h-fit sticky top-20">
        <CardContent className="flex flex-col items-center p-6">
          <Avatar className="h-24 w-24 mb-4">
            <AvatarImage src={seller.avatar || "/placeholder.svg"} alt={seller.name} />
            <AvatarFallback className="text-4xl">
              {seller.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <h2 className="text-2xl font-bold mb-1">{seller.name}</h2>
          <p className="text-muted-foreground flex items-center gap-1 mb-4">
            <Building2 className="h-4 w-4" /> {seller.businessName}
          </p>
          <p className="text-muted-foreground flex items-center gap-1 mb-6">
            <MapPin className="h-4 w-4" /> {seller.location}
          </p>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <Tabs defaultValue="overview" className="w-full">
          <CardHeader className="pb-0">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="assets">Assets</TabsTrigger>
            </TabsList>
          </CardHeader>
          <CardContent className="p-6">
            <TabsContent value="overview" className="mt-4 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Business Overview</h3>
                <p className="text-muted-foreground">{seller.uniqueValueProp}</p>
              </div>
              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Key Metrics</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Lightbulb className="h-4 w-4 text-primary" />
                      <span>Industry: {seller.industry}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-primary" />
                      <span>Annual Revenue: {seller.annualRevenue}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span>Employees: {seller.employeeCount}</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Sale Intent</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-primary" />
                      <span>Reason for Selling: {seller.reasonForSelling.join(", ")}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>Ideal Timeline: {seller.idealTimeline}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="details" className="mt-4 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">About {seller.businessName}</h3>
                <p className="text-muted-foreground">
                  {seller.businessName} is a leading company in the {seller.industry} sector, known for its{" "}
                  {seller.uniqueValueProp.toLowerCase()}. Established in 2010, it has consistently delivered strong
                  financial performance and built a loyal customer base. The current owner, {seller.name}, is looking to
                  sell due to {seller.reasonForSelling.join(" and ").toLowerCase()} and is seeking a buyer who can
                  continue its legacy and drive future growth.
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="text-lg font-semibold mb-2">Operational Highlights</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Strong operational efficiency with streamlined workflows.</li>
                  <li>Diversified client portfolio with long-term contracts.</li>
                  <li>Experienced and dedicated team of {seller.employeeCount} employees.</li>
                  <li>Robust technology infrastructure supporting scalable operations.</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="assets" className="mt-4 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Key Assets Included in Sale</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  {seller.assetsForSale.map((asset, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-primary" />
                      <span>{asset}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Separator />
              <div>
                <h3 className="text-lg font-semibold mb-2">Growth Opportunities</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Expand into new geographic markets.</li>
                  <li>Introduce new product lines/services leveraging existing technology.</li>
                  <li>Optimize marketing strategies for increased customer acquisition.</li>
                  <li>Potential for strategic partnerships and collaborations.</li>
                </ul>
              </div>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  )
}
