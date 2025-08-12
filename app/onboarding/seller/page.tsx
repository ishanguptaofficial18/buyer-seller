import { SellerOnboardingForm } from "@/components/onboarding/seller-onboarding-form"

export default function SellerOnboardingPage() {
  return (
    <div className="container flex flex-col items-center justify-center py-12">
      <div className="max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-center mb-8">Seller Onboarding</h1>
        <SellerOnboardingForm />
      </div>
    </div>
  )
}
