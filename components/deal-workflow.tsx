"use client"

import { Label } from "@/components/ui/label"

import { Checkbox } from "@/components/ui/checkbox"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  CheckCircle,
  XCircle,
  MessageSquare,
  Upload,
  Download,
  Clock,
  File,
  AlertCircle,
  Calendar,
  UserCheck,
} from "lucide-react"
import { type Deal, dealStages } from "@/lib/data"
import { cn } from "@/lib/utils"
import { toast } from "react-toastify"
import { FinancialAnalyzer } from "./ai-tools/financial-analyzer"

interface DealWorkflowProps {
  deal: Deal
}

export function DealWorkflow({ deal }: DealWorkflowProps) {
  const [newMessage, setNewMessage] = useState("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, send message to backend
      console.log("Sending message:", newMessage)
      toast.success("Message Sent! Your message has been sent to the other party.")
      setNewMessage("")
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0])
      toast.info(`File Selected: ${event.target.files[0].name} is ready to upload.`)
    }
  }

  const handleUploadDocument = () => {
    if (selectedFile) {
      // In a real app, upload file to storage and update deal documents
      console.log("Uploading file:", selectedFile.name)
      toast.success(`Document Uploaded! ${selectedFile.name} has been uploaded.`)
      setSelectedFile(null)
    } else {
      toast.error("No File Selected. Please select a file to upload.")
    }
  }

  const handleMarkTaskComplete = (taskId: string) => {
    // In a real app, update task status in backend
    console.log("Task completed:", taskId)
    toast.success("Task Completed! The task has been marked as complete.")
  }

  const currentStageIndex = dealStages.findIndex((stage) => stage.name === deal.status)

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">{deal.businessName}</CardTitle>
          <CardDescription>
            Deal between {deal.buyerName} (Buyer) and {deal.sellerName} (Seller)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-medium">Deal Progress:</span>
            <Progress value={deal.progress} className="flex-1 h-3" />
            <span className="text-sm text-muted-foreground">{deal.progress}%</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 text-center">
            {dealStages.map((stage, index) => {
              const isActive = index === currentStageIndex
              const isCompleted = index < currentStageIndex
              const Icon = stage.icon
              return (
                <div
                  key={stage.name}
                  className={cn(
                    "flex flex-col items-center p-2 rounded-md",
                    isCompleted && "bg-primary/10 text-primary",
                    isActive && "bg-primary text-primary-foreground shadow-md",
                    !isCompleted && !isActive && "text-muted-foreground",
                  )}
                >
                  <Icon className="h-6 w-6 mb-1" />
                  <span className="text-xs font-medium">{stage.name}</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="ai-tools">AI Tools</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Deal Overview</CardTitle>
              <CardDescription>Key information and next steps for this acquisition.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Current Stage: {deal.status}</h3>
                <p className="text-muted-foreground">
                  {deal.status === "NDA" && "Non-Disclosure Agreement is being reviewed and signed by both parties."}
                  {deal.status === "LOI" && "Letter of Intent is being drafted and negotiated."}
                  {deal.status === "Due Diligence" && "Financials, legal documents, and operations are under review."}
                  {deal.status === "Closing" &&
                    "Final legal documents are being prepared for the transfer of ownership."}
                  {deal.status === "Closed" && "Congratulations! This deal has successfully closed."}
                  {deal.status === "Terminated" && "This deal has been terminated."}
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">Next Key Actions</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  {deal.tasks
                    .filter((task) => !task.completed)
                    .slice(0, 3)
                    .map((task) => (
                      <li key={task.id} className="flex items-center">
                        <AlertCircle className="h-4 w-4 mr-2 text-orange-500" />
                        <span>
                          {task.description} (Due: {task.dueDate})
                        </span>
                      </li>
                    ))}
                  {deal.tasks.filter((task) => !task.completed).length === 0 && <li>No pending tasks.</li>}
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
              <CardDescription>Manage all legal, financial, and operational documents for this deal.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Input type="file" onChange={handleFileUpload} className="flex-1" />
                  <Button onClick={handleUploadDocument} disabled={!selectedFile}>
                    <Upload className="mr-2 h-4 w-4" /> Upload
                  </Button>
                </div>
                <Separator />
                <div className="grid gap-3">
                  {deal.documents.length > 0 ? (
                    deal.documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-3 border rounded-md">
                        <div className="flex items-center space-x-3">
                          <File className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {doc.type} &bull; Uploaded by {doc.uploadedBy} on {doc.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {doc.status === "approved" && <CheckCircle className="h-5 w-5 text-primary" />}
                          {doc.status === "pending" && <Clock className="h-5 w-5 text-orange-500" />}
                          {doc.status === "rejected" && <XCircle className="h-5 w-5 text-destructive" />}
                          <Button variant="ghost" size="icon">
                            <Download className="h-5 w-5" />
                            <span className="sr-only">Download</span>
                          </Button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No documents uploaded yet.</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chat" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Deal Chat</CardTitle>
              <CardDescription>Communicate directly with the other party.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col h-[500px]">
              <ScrollArea className="flex-1 p-4 border rounded-md mb-4">
                <div className="space-y-4">
                  {deal.messages.map((msg) => (
                    <div key={msg.id} className={cn("flex", msg.sender === "buyer" ? "justify-end" : "justify-start")}>
                      <div
                        className={cn(
                          "max-w-[70%] p-3 rounded-lg",
                          msg.sender === "buyer"
                            ? "bg-primary text-primary-foreground rounded-br-none"
                            : msg.sender === "seller"
                              ? "bg-muted rounded-bl-none"
                              : "bg-gray-100 text-gray-600 text-sm italic rounded-lg",
                        )}
                      >
                        {msg.sender !== "system" && (
                          <div className="font-semibold text-xs mb-1">{msg.sender === "buyer" ? "You" : "Seller"}</div>
                        )}
                        <p>{msg.content}</p>
                        <p className="text-xs text-right mt-1 opacity-75">
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="flex space-x-2">
                <Textarea
                  placeholder="Type your message here..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 resize-none"
                  rows={1}
                />
                <Button onClick={handleSendMessage}>
                  <MessageSquare className="mr-2 h-4 w-4" /> Send
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Tasks & Milestones</CardTitle>
              <CardDescription>Track all action items for this deal.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {deal.tasks.length > 0 ? (
                  deal.tasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id={`task-${task.id}`}
                          checked={task.completed}
                          onCheckedChange={() => handleMarkTaskComplete(task.id)}
                          disabled={task.completed}
                        />
                        <div>
                          <Label
                            htmlFor={`task-${task.id}`}
                            className={cn("font-medium", task.completed && "line-through text-muted-foreground")}
                          >
                            {task.description}
                          </Label>
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> Due: {task.dueDate} &bull;
                            <UserCheck className="h-3 w-3" /> Assigned to: {task.assignedTo}
                          </p>
                        </div>
                      </div>
                      {!task.completed && (
                        <Button variant="outline" size="sm" onClick={() => handleMarkTaskComplete(task.id)}>
                          Mark Complete
                        </Button>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-4">No tasks defined for this deal yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-tools" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Tools</CardTitle>
              <CardDescription>Leverage AI to accelerate your due diligence and analysis.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FinancialAnalyzer />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
