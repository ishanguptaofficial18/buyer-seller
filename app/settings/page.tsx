"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "react-toastify"
import { buyers, sellers } from "@/lib/data"

export default function SettingsPage() {
  // Simulate current user role and ID for demonstration
  const [userRole, setUserRole] = useState<"buyer" | "seller">("seller") // Default to seller
  const [userId, setUserId] = useState<string>("s1") // Default to Ishan Gupta (seller)

  // Mock state for form fields (in a real app, these would be fetched/managed)
  const [profileName, setProfileName] = useState("Ishan Gupta")
  const [companyName, setCompanyName] = useState("Innovate Software Co.")
  const [bio, setBio] = useState("Leading innovator in the tech industry, seeking strategic acquisitions.")

  // Seller-specific settings
  const [sellerIndustry, setSellerIndustry] = useState("Software")
  const [sellerAnnualRevenue, setSellerAnnualRevenue] = useState("$8M")
  const [sellerReasonForSelling, setSellerReasonForSelling] = useState<string[]>(["Retirement", "New Venture"])

  // Buyer-specific settings
  const [buyerIndustries, setBuyerIndustries] = useState<string[]>(["Software", "Fintech", "AI"])
  const [buyerRevenueRange, setBuyerRevenueRange] = useState("$5M - $20M")
  const [buyerInvestmentThesis, setBuyerInvestmentThesis] = useState(
    "Seeking high-growth SaaS companies with strong recurring revenue and a clear path to profitability.",
  )

  const handleRoleChange = (role: "buyer" | "seller") => {
    setUserRole(role)
    if (role === "buyer") {
      setUserId("b1") 
      const buyer = buyers.find((b) => b.id === "b1")
      if (buyer) {
        setProfileName(buyer.name)
        setCompanyName(buyer.company)
        setBio(buyer.investmentThesis)
        setBuyerIndustries(buyer.industries)
        setBuyerRevenueRange(buyer.revenueRange)
        setBuyerInvestmentThesis(buyer.investmentThesis)
      }
    } else {
      setUserId("s1") // Ishan Gupta
      const seller = sellers.find((s) => s.id === "s1")
      if (seller) {
        setProfileName(seller.name)
        setCompanyName(seller.businessName)
        setBio(seller.uniqueValueProp)
        setSellerIndustry(seller.industry)
        setSellerAnnualRevenue(seller.annualRevenue)
        setSellerReasonForSelling(seller.reasonForSelling)
      }
    }
  }

  const handleSaveProfile = () => {
    // In a real app, send updated profile data to API
    console.log("Saving profile:", { profileName, companyName, bio })
    toast.success("Profile Updated! Your profile information has been saved.")
  }

  const handleSaveRoleSpecificSettings = () => {
    if (userRole === "seller") {
      console.log("Saving seller settings:", { sellerIndustry, sellerAnnualRevenue, sellerReasonForSelling })
    } else {
      console.log("Saving buyer settings:", { buyerIndustries, buyerRevenueRange, buyerInvestmentThesis })
    }
    toast.success("Settings Updated! Your role-specific settings have been saved.")
  }

  const handleCheckboxChange = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    currentArray: string[],
    value: string,
  ) => {
    if (currentArray.includes(value)) {
      setter(currentArray.filter((item) => item !== value))
    } else {
      setter([...currentArray, value])
    }
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <Card className="mb-8">
        <CardContent className="p-4 flex items-center gap-4">
          <Label htmlFor="user-role-toggle" className="font-semibold">
            View settings as:
          </Label>
          <RadioGroup
            id="user-role-toggle"
            defaultValue={userRole}
            onValueChange={handleRoleChange}
            className="flex space-x-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="seller" id="settings-role-seller" />
              <Label htmlFor="settings-role-seller">Seller</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="buyer" id="settings-role-buyer" />
              <Label htmlFor="settings-role-buyer">Buyer</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>Update your personal and company details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Your Name</Label>
              <Input id="name" value={profileName} onChange={(e) => setProfileName(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue="user@example.com" disabled />
            </div>
            <div>
              <Label htmlFor="company">Company / Business Name</Label>
              <Input id="company" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="bio">{userRole === "seller" ? "Business Value Proposition" : "Investment Thesis"}</Label>
              <Textarea id="bio" value={bio} onChange={(e) => setBio(e.target.value)} rows={4} />
            </div>
            <Button onClick={handleSaveProfile}>Save Profile</Button>
          </CardContent>
        </Card>

        {userRole === "seller" && (
          <Card>
            <CardHeader>
              <CardTitle>Seller-Specific Settings</CardTitle>
              <CardDescription>Manage details about your business for sale.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="seller-industry">Industry of your Business</Label>
                <Select onValueChange={setSellerIndustry} value={sellerIndustry}>
                  <SelectTrigger id="seller-industry">
                    <SelectValue placeholder="Select an industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Software">Software</SelectItem>
                    <SelectItem value="E-commerce">E-commerce</SelectItem>
                    <SelectItem value="Healthcare">Healthcare</SelectItem>
                    <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="Real Estate">Real Estate</SelectItem>
                    <SelectItem value="Retail">Retail</SelectItem>
                    <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
                    <SelectItem value="Services">Services</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="seller-annual-revenue">Approximate Annual Revenue</Label>
                <Select onValueChange={setSellerAnnualRevenue} value={sellerAnnualRevenue}>
                  <SelectTrigger id="seller-annual-revenue">
                    <SelectValue placeholder="Select a revenue range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="< $1M">{"< $1M"}</SelectItem>
                    <SelectItem value="$1M - $5M">$1M - $5M</SelectItem>
                    <SelectItem value="$5M - $20M">$5M - $20M</SelectItem>
                    <SelectItem value="$20M - $50M">$20M - $50M</SelectItem>
                    <SelectItem value="> $50M">{"> $50M"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Primary Reason(s) for Selling</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {[
                    "Retirement",
                    "New Venture",
                    "Health Reasons",
                    "Burnout",
                    "Lack of Capital",
                    "Strategic Shift",
                    "Family Reasons",
                    "Other",
                  ].map((reason) => (
                    <div key={reason} className="flex items-center space-x-2">
                      <Checkbox
                        id={`reason-${reason}`}
                        checked={sellerReasonForSelling.includes(reason)}
                        onCheckedChange={() =>
                          handleCheckboxChange(setSellerReasonForSelling, sellerReasonForSelling, reason)
                        }
                      />
                      <Label htmlFor={`reason-${reason}`}>{reason}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <Button onClick={handleSaveRoleSpecificSettings}>Save Seller Settings</Button>
            </CardContent>
          </Card>
        )}

        {userRole === "buyer" && (
          <Card>
            <CardHeader>
              <CardTitle>Buyer-Specific Settings</CardTitle>
              <CardDescription>Manage your acquisition preferences and criteria.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Industries of Interest</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {[
                    "Software",
                    "E-commerce",
                    "Healthcare",
                    "Manufacturing",
                    "Real Estate",
                    "Retail",
                    "Food & Beverage",
                    "Services",
                  ].map((industry) => (
                    <div key={industry} className="flex items-center space-x-2">
                      <Checkbox
                        id={`buyer-industry-${industry}`}
                        checked={buyerIndustries.includes(industry)}
                        onCheckedChange={() => handleCheckboxChange(setBuyerIndustries, buyerIndustries, industry)}
                      />
                      <Label htmlFor={`buyer-industry-${industry}`}>{industry}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Label htmlFor="buyer-revenue-range">Preferred Annual Revenue Range of Target Business</Label>
                <Select onValueChange={setBuyerRevenueRange} value={buyerRevenueRange}>
                  <SelectTrigger id="buyer-revenue-range">
                    <SelectValue placeholder="Select a range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="< $1M">{"< $1M"}</SelectItem>
                    <SelectItem value="$1M - $5M">$1M - $5M</SelectItem>
                    <SelectItem value="$5M - $20M">$5M - $20M</SelectItem>
                    <SelectItem value="$20M - $50M">$20M - $50M</SelectItem>
                    <SelectItem value="> $50M">{"> $50M"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="buyer-investment-thesis">Your Investment Thesis/Strategy</Label>
                <Textarea
                  id="buyer-investment-thesis"
                  value={buyerInvestmentThesis}
                  onChange={(e) => setBuyerInvestmentThesis(e.target.value)}
                  placeholder="e.g., Seeking undervalued assets with strong growth potential through operational improvements."
                  rows={4}
                />
              </div>
              <Button onClick={handleSaveRoleSpecificSettings}>Save Buyer Settings</Button>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>Manage how you receive updates.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="email-notifications">Email Notifications</Label>
              <Switch id="email-notifications" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="in-app-notifications">In-App Notifications</Label>
              <Switch id="in-app-notifications" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="new-match-alerts">New Match Alerts</Label>
              <Switch id="new-match-alerts" defaultChecked />
            </div>
            <Button
              onClick={() => toast.success("Notifications Saved! Your notification preferences have been updated.")}
            >
              Save Preferences
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account Security</CardTitle>
            <CardDescription>Manage your account security settings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="current-password">Current Password</Label>
              <Input id="current-password" type="password" />
            </div>
            <div>
              <Label htmlFor="new-password">New Password</Label>
              <Input id="new-password" type="password" />
            </div>
            <div>
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <Input id="confirm-password" type="password" />
            </div>
            <Button onClick={() => toast.success("Password Changed! Your password has been successfully updated.")}>
              Change Password
            </Button>
            <Separator className="my-4" />
            <div className="flex items-center justify-between">
              <Label htmlFor="two-factor">Two-Factor Authentication</Label>
              <Switch id="two-factor" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Delete Account</CardTitle>
            <CardDescription>
              Permanently delete your account and all associated data. This action cannot be undone.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="destructive"
              onClick={() =>
                toast.error(
                  "Account Deletion Initiated. Your account deletion request has been received. We'll contact you shortly.",
                )
              }
            >
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
