import { BuyerOnboardingForm } from "@/components/onboarding/buyer-onboarding-form"

export default function BuyerOnboardingPage() {
  return (
    <div className="container flex flex-col items-center justify-center py-12">
      <div className="max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-center mb-8">Buyer Onboarding</h1>
        <BuyerOnboardingForm />
      </div>
    </div>
  )
}
