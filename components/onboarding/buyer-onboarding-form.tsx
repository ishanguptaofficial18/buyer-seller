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

export function BuyerOnboardingForm() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    location: "",
    industries: [],
    revenueRange: "",
    investmentThesis: "",
    fundingSource: [],
    acquisitionExperience: "",
    teamSize: "",
    acquisitionGoals: [],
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
    console.log("Buyer Onboarding Data:", formData)
    toast.success("Onboarding Complete! Your buyer profile is now active.")
    router.push("/dashboard") // Redirect to dashboard or buyer browse page
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <CardHeader>
              <CardTitle>Step 1: Basic Information</CardTitle>
              <CardDescription>Tell us about your company and contact details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g., Global Acquisitions Inc."
                />
              </div>
              <div>
                <Label htmlFor="contactName">Your Name</Label>
                <Input
                  id="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  placeholder="e.g., Jane Doe"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g., jane.doe@example.com"
                />
              </div>
              <div>
                <Label htmlFor="location">Location (City, State/Country)</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g., New York, NY"
                />
              </div>
            </CardContent>
          </>
        )
      case 2:
        return (
          <>
            <CardHeader>
              <CardTitle>Step 2: Acquisition Focus</CardTitle>
              <CardDescription>What kind of businesses are you looking to acquire?</CardDescription>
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
                        id={`industry-${industry}`}
                        checked={formData.industries.includes(industry)}
                        onCheckedChange={() => handleCheckboxChange("industries", industry)}
                      />
                      <Label htmlFor={`industry-${industry}`}>{industry}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Label htmlFor="revenueRange">Preferred Annual Revenue Range of Target Business</Label>
                <Select
                  onValueChange={(value) => handleSelectChange("revenueRange", value)}
                  value={formData.revenueRange}
                >
                  <SelectTrigger id="revenueRange">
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
            </CardContent>
          </>
        )
      case 3:
        return (
          <>
            <CardHeader>
              <CardTitle>Step 3: Investment Strategy</CardTitle>
              <CardDescription>Describe your approach to acquisitions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="investmentThesis">Your Investment Thesis/Strategy</Label>
                <Textarea
                  id="investmentThesis"
                  value={formData.investmentThesis}
                  onChange={handleChange}
                  placeholder="e.g., Seeking undervalued assets with strong growth potential through operational improvements."
                  rows={4}
                />
              </div>
              <div>
                <Label>Primary Funding Source(s)</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {[
                    "Self-funded",
                    "Venture Capital",
                    "Private Equity",
                    "Bank Loans",
                    "Angel Investors",
                    "Strategic Partners",
                  ].map((source) => (
                    <div key={source} className="flex items-center space-x-2">
                      <Checkbox
                        id={`funding-${source}`}
                        checked={formData.fundingSource.includes(source)}
                        onCheckedChange={() => handleCheckboxChange("fundingSource", source)}
                      />
                      <Label htmlFor={`funding-${source}`}>{source}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </>
        )
      case 4:
        return (
          <>
            <CardHeader>
              <CardTitle>Step 4: Experience & Team</CardTitle>
              <CardDescription>Highlight your acquisition background and team capabilities.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="acquisitionExperience">Your Experience with Business Acquisitions</Label>
                <RadioGroup
                  onValueChange={(value) => handleSelectChange("acquisitionExperience", value)}
                  value={formData.acquisitionExperience}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="none" id="exp-none" />
                    <Label htmlFor="exp-none">No prior experience</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="1-2" id="exp-1-2" />
                    <Label htmlFor="exp-1-2">1-2 acquisitions</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="3-5" id="exp-3-5" />
                    <Label htmlFor="exp-3-5">3-5 acquisitions</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="5+" id="exp-5+" />
                    <Label htmlFor="exp-5+">5+ acquisitions</Label>
                  </div>
                </RadioGroup>
              </div>
              <div>
                <Label htmlFor="teamSize">Size of your Acquisition Team</Label>
                <Select onValueChange={(value) => handleSelectChange("teamSize", value)} value={formData.teamSize}>
                  <SelectTrigger id="teamSize">
                    <SelectValue placeholder="Select team size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 (Solo Buyer)</SelectItem>
                    <SelectItem value="2-5">2-5 people</SelectItem>
                    <SelectItem value="6-10">6-10 people</SelectItem>
                    <SelectItem value="10+">10+ people</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </>
        )
      case 5:
        return (
          <>
            <CardHeader>
              <CardTitle>Step 5: Acquisition Goals</CardTitle>
              <CardDescription>What are your primary objectives for acquiring a business?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Primary Acquisition Goals</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {[
                    "Market Expansion",
                    "Technology Acquisition",
                    "Talent Acquisition",
                    "Synergy with existing business",
                    "Diversification",
                    "Financial Investment",
                  ].map((goal) => (
                    <div key={goal} className="flex items-center space-x-2">
                      <Checkbox
                        id={`goal-${goal}`}
                        checked={formData.acquisitionGoals.includes(goal)}
                        onCheckedChange={() => handleCheckboxChange("acquisitionGoals", goal)}
                      />
                      <Label htmlFor={`goal-${goal}`}>{goal}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 p-4 bg-muted rounded-md">
                <h3 className="font-semibold mb-2">Review Your Information:</h3>
                <p className="text-sm">
                  <strong>Company:</strong> {formData.companyName}
                </p>
                <p className="text-sm">
                  <strong>Contact:</strong> {formData.contactName}
                </p>
                <p className="text-sm">
                  <strong>Location:</strong> {formData.location}
                </p>
                <p className="text-sm">
                  <strong>Industries:</strong> {formData.industries.join(", ") || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Revenue Range:</strong> {formData.revenueRange || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Investment Thesis:</strong> {formData.investmentThesis || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Funding:</strong> {formData.fundingSource.join(", ") || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Experience:</strong> {formData.acquisitionExperience || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Team Size:</strong> {formData.teamSize || "N/A"}
                </p>
                <p className="text-sm">
                  <strong>Goals:</strong> {formData.acquisitionGoals.join(", ") || "N/A"}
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
