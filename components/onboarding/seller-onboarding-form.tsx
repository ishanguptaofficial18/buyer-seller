"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

export function SellerOnboardingForm() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    businessName: "",
    contactName: "",
    email: "",
    businessLocation: "",
    industry: "",
    annualRevenue: "",
    reasonForSelling: [],
    idealTimeline: "",
    uniqueValueProp: "",
    employeeCount: "",
    assetsForSale: [],
  })
  const router = useRouter()

  const totalSteps = 5

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSelectChange = (id: string, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const handleCheckboxChange = (id: string, value: string) => {
    setFormData((prev) => {
      const currentArray = prev[id as keyof typeof prev] as string[]
      if (currentArray.includes(value)) {
        return { ...prev, [id]: currentArray.filter((item) => item !== value) }
      } else {
        return { ...prev, [id]: [...currentArray, value] }
      }
    })
  }

  const nextStep = () => setStep((prev) => Math.min(prev + 1, totalSteps))
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, send formData to API
    console.log("Seller Onboarding Data:", formData)
    toast.success("Onboarding Complete! Your seller profile is now active.")
    router.push("/dashboard") // Redirect to dashboard or seller browse page
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <CardHeader>
              <CardTitle>Step 1: Business Basics</CardTitle>
              <CardDescription>Tell us about your business and contact details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="businessName">Business Name</Label>
                <Input
                  id="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  placeholder="e.g., Acme Innovations LLC"
                />
              </div>
              <div>
                <Label htmlFor="contactName">Your Name</Label>
                <Input
                  id="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  placeholder="e.g., John Smith"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g., john.smith@example.com"
                />
              </div>
              <div>
                <Label htmlFor="businessLocation">Business Location (City, State/Country)</Label>
                <Input
                  id="businessLocation"
                  value={formData.businessLocation}
                  onChange={handleChange}
                  placeholder="e.g., San Francisco, CA"
                />
              </div>
            </CardContent>
          </>
        )
      case 2:
        return (
          <>
            <CardHeader>
              <CardTitle>Step 2: Business Overview</CardTitle>
              <CardDescription>Provide key details about your business operations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="industry">Industry of your Business</Label>
                <Select onValueChange={(value) => handleSelectChange("industry", value)} value={formData.industry}>
                  <SelectTrigger id="industry">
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
                <Label htmlFor="annualRevenue">Approximate Annual Revenue</Label>
                <Select
                  onValueChange={(value) => handleSelectChange("annualRevenue", value)}
                  value={formData.annualRevenue}
                >
                  <SelectTrigger id="annualRevenue">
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
                <Label htmlFor="employeeCount">Number of Employees</Label>
                <Select
                  onValueChange={(value) => handleSelectChange("employeeCount", value)}
                  value={formData.employeeCount}
                >
                  <SelectTrigger id="employeeCount">
                    <SelectValue placeholder="Select employee count" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-5">1-5</SelectItem>
                    <SelectItem value="6-20">6-20</SelectItem>
                    <SelectItem value="21-50">21-50</SelectItem>
                    <SelectItem value="51-200">51-200</SelectItem>
                    <SelectItem value="200+">200+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </>
        )
      case 3:
        return (
          <>
            <CardHeader>
              <CardTitle>Step 3: Sale Intent</CardTitle>
              <CardDescription>Why are you selling, and what is your ideal timeline?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
                        checked={formData.reasonForSelling.includes(reason)}
                        onCheckedChange={() => handleCheckboxChange("reasonForSelling", reason)}
                      />
                      <Label htmlFor={`reason-${reason}`}>{reason}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Label htmlFor="idealTimeline">Ideal Timeline for Sale Completion</Label>
                <RadioGroup
                  onValueChange={(value) => handleSelectChange("idealTimeline", value)}
                  value={formData.idealTimeline}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="3-6 months" id="timeline-3-6" />
                    <Label htmlFor="timeline-3-6">3-6 months</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="6-12 months" id="timeline-6-12" />
                    <Label htmlFor="timeline-6-12">6-12 months</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="12+ months" id="timeline-12+" />
                    <Label htmlFor="timeline-12+">12+ months</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="flexible" id="timeline-flexible" />
                    <Label htmlFor="timeline-flexible">Flexible</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </>
        )
      case 4:
        return (
          <>
            <CardHeader>
              <CardTitle>Step 4: Business Highlights</CardTitle>
              <CardDescription>What makes your business unique and attractive to buyers?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="uniqueValueProp">Unique Value Proposition / Key Strengths</Label>
                <Textarea
                  id="uniqueValueProp"
                  value={formData.uniqueValueProp}
                  onChange={handleChange}
                  placeholder="e.g., Proprietary technology, strong recurring revenue, established brand, loyal customer base."
                  rows={4}
                />
              </div>
              <div>
                <Label>Key Assets Included in Sale</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {[
                    "Customer List",
                    "Intellectual Property (IP)",
                    "Real Estate",
                    "Equipment/Inventory",
                    "Brand & Trademarks",
                    "Contracts & Agreements",
                    "Employees",
                  ].map((asset) => (
                    <div key={asset} className="flex items-center space-x-2">
                      <Checkbox
                        id={`asset-${asset}`}
                        checked={formData.assetsForSale.includes(asset)}
                        onCheckedChange={() => handleCheckboxChange("assetsForSale", asset)}
                      />
                      <Label htmlFor={`asset-${asset}`}>{asset}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </>
        )
      case 5:
        return (
          <>
            <CardHeader>
              <CardTitle>Step 5: Review & Confirm</CardTitle>
              <CardDescription>Please review your information before submitting.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="mt-6 p-4 bg-muted rounded-md">
                <h3 className="font-semibold mb-2">Your Business Profile:</h3>
                <p className="text-sm">
                  <strong>Business Name:</strong> {formData.businessName}
                </p>
                <p className="text-sm">
                  <strong>Contact:</strong> {formData.contactName}
                </p>
                <p className="text-sm">
                  <strong>Location:</strong> {formData.businessLocation}
                </p>
                <p className="text-sm">
                  <strong>Industry:</strong> {formData.industry || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Annual Revenue:</strong> {formData.annualRevenue || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Employees:</strong> {formData.employeeCount || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Reason for Selling:</strong> {formData.reasonForSelling.join(", ") || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Ideal Timeline:</strong> {formData.idealTimeline || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Value Prop:</strong> {formData.uniqueValueProp || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Assets:</strong> {formData.assetsForSale.join(", ") || "N/A"}
                </p>
              </div>
            </CardContent>
          </>
        )
      default:
        return null
    }
  }

  return (
    <Card className="w-full">
      <Progress value={(step / totalSteps) * 100} className="h-2 rounded-t-lg" />
      <form onSubmit={handleSubmit}>
        {renderStep()}
        <div className="flex justify-between p-6 border-t">
          {step > 1 && (
            <Button type="button" variant="outline" onClick={prevStep}>
              Back
            </Button>
          )}
          {step < totalSteps ? (
            <Button type="button" onClick={nextStep} className="ml-auto">
              Next
            </Button>
          ) : (
            <Button type="submit" className="ml-auto">
              Complete Onboarding
            </Button>
          )}
        </div>
      </form>
    </Card>
  )
}
