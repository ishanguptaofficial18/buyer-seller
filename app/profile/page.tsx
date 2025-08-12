"use client"

import { useState } from "react"
import { BuyerProfile } from "@/components/buyer-profile"
import { SellerProfile } from "@/components/seller-profile"
import { buyers, sellers } from "@/lib/data"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

export default function ProfilePage() {
  // Simulate current user role and ID for demonstration
  const [userRole, setUserRole] = useState<"buyer" | "seller">("seller") // Default to seller
  const [userId, setUserId] = useState<string>("s1") // Default to Ishan Gupta (seller)

  const handleRoleChange = (role: "buyer" | "seller") => {
    setUserRole(role)
    if (role === "buyer") {
      setUserId("b1") 
    } else {
      setUserId("s1") // Ishan Gupta
    }
  }

  const currentUser = userRole === "buyer" ? buyers.find((b) => b.id === userId) : sellers.find((s) => s.id === userId)

  if (!currentUser) {
    return (
      <div className="container py-8 text-center text-muted-foreground">
        User profile not found. Please select a role.
      </div>
    )
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <Card className="mb-8">
        <CardContent className="p-4 flex items-center gap-4">
          <Label htmlFor="user-role-toggle" className="font-semibold">
            View as:
          </Label>
          <RadioGroup
            id="user-role-toggle"
            defaultValue={userRole}
            onValueChange={handleRoleChange}
            className="flex space-x-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="seller" id="role-seller" />
              <Label htmlFor="role-seller">Seller</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="buyer" id="role-buyer" />
              <Label htmlFor="role-buyer">Buyer</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {userRole === "buyer" && <BuyerProfile buyer={currentUser as (typeof buyers)[0]} />}
      {userRole === "seller" && <SellerProfile seller={currentUser as (typeof sellers)[0]} />}
    </div>
  )
}
