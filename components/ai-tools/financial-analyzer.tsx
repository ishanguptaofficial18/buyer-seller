"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Upload, FileText, Loader2, CheckCircle, AlertCircle } from "lucide-react"
import { toast } from "react-toastify"

export function FinancialAnalyzer() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [analysisResult, setAnalysisResult] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0]
      if (
        file.type === "application/pdf" ||
        file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      ) {
        setSelectedFile(file)
        setAnalysisResult(null)
        setError(null)
      } else {
        toast.error("Invalid File Type. Please upload a PDF or Excel file (.pdf, .xlsx).")
        setSelectedFile(null)
      }
    }
  }

  const handleAnalyze = async () => {
    if (!selectedFile) {
      toast.error("No File Selected. Please select a financial document to analyze.")
      return
    }

    setIsLoading(true)
    setError(null)
    setAnalysisResult(null)

    // Simulate API call to AI service
    try {
      // In a real application, you would send the file to a backend API route
      // that then calls an AI model (e.g., via @ai-sdk/openai or other providers)
      // to analyze the document.
      // For this UI demonstration, we'll mock the response.
      await new Promise((resolve) => setTimeout(resolve, 2000)) // Simulate network delay

      const mockAnalysis = `
        **Financial Document Analysis Summary for "${selectedFile.name}"**

        **Key Highlights:**
        - **Revenue Growth:** Strong year-over-year revenue growth of 15% in the last fiscal year.
        - **Profitability:** Net profit margin improved to 12% from 10% previously, indicating better cost management.
        - **Cash Flow:** Healthy operating cash flow, sufficient to cover current liabilities and reinvestment.
        - **Debt:** Low debt-to-equity ratio, indicating a strong balance sheet.

        **Key Metrics:**
        - **Revenue (FY2023):** $12.5 Million
        - **Net Profit (FY2023):** $1.5 Million
        - **Gross Margin:** 45%
        - **Operating Expenses:** 30% of revenue
        - **Current Ratio:** 2.1x (Healthy liquidity)
        - **Debt-to-Equity Ratio:** 0.3x (Low leverage)

        **Potential Red Flags/Areas for Further Inquiry:**
        - **Customer Concentration:** Top 3 customers account for 40% of revenue, posing a concentration risk.
        - **Accounts Receivable Days:** Average 60 days, slightly higher than industry average.
        - **Capital Expenditures:** Increased significantly in Q4, requiring understanding of future investment plans.

        **Overall Assessment:**
        The company demonstrates solid financial performance with consistent growth and strong profitability. Its low debt and healthy cash flow position make it an attractive acquisition target. Further due diligence should focus on customer diversification strategies and the rationale behind recent capital expenditures.
      `
      setAnalysisResult(mockAnalysis)
      toast.success("Analysis Complete! The financial document has been successfully analyzed.")
    } catch (err) {
      console.error("Financial analysis failed:", err)
      setError("Failed to analyze document. Please try again.")
      toast.error("Analysis Failed. There was an error processing your document.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Financial Document Analyzer</CardTitle>
        <CardDescription>
          Upload financial statements (PDF, Excel) to get an AI-powered summary of key metrics, highlights, and
          potential red flags.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
          <Input
            id="financial-file-upload"
            type="file"
            accept=".pdf,.xlsx"
            onChange={handleFileChange}
            className="flex-1"
          />
          <Button onClick={handleAnalyze} disabled={!selectedFile || isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Analyze Document
              </>
            )}
          </Button>
        </div>

        {selectedFile && (
          <div className="flex items-center text-sm text-muted-foreground">
            <FileText className="mr-2 h-4 w-4" />
            <span>
              Selected: {selectedFile.name} ({Math.round(selectedFile.size / 1024)} KB)
            </span>
          </div>
        )}

        {error && (
          <div className="flex items-center p-3 rounded-md bg-destructive/10 text-destructive">
            <AlertCircle className="mr-2 h-5 w-5" />
            <span>{error}</span>
          </div>
        )}

        {analysisResult && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center">
              <CheckCircle className="mr-2 h-5 w-5 text-primary" />
              Analysis Result:
            </h3>
            <Textarea
              value={analysisResult}
              readOnly
              rows={15}
              className="font-mono text-sm bg-muted border-none resize-none"
            />
            <p className="text-xs text-muted-foreground">
              Disclaimer: AI analysis is for informational purposes only and should not replace professional financial
              advice. Always verify information.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
