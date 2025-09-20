"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, MapPin, Camera, AlertTriangle, CheckCircle, Users, Clock, Upload, Send, Map } from "lucide-react"

export default function SafetyMapPage() {
  const [selectedArea, setSelectedArea] = useState<"safe" | "unsafe" | null>(null)
  const [reportText, setReportText] = useState("")
  const [showConfirmation, setShowConfirmation] = useState(false)

  const handleMarkArea = (type: "safe" | "unsafe") => {
    setSelectedArea(type)
    setShowConfirmation(true)
    setTimeout(() => setShowConfirmation(false), 3000)
  }

  const handleSubmitReport = () => {
    if (reportText.trim()) {
      alert(`Safety report submitted: ${reportText}`)
      setReportText("")
    }
  }

  const communityReports = [
    {
      id: 1,
      type: "safe",
      location: "Central Park Area",
      description: "Well-lit area with good security presence. Safe for evening walks.",
      timestamp: "2 hours ago",
      author: "TravelSafe_User",
      votes: 12,
    },
    {
      id: 2,
      type: "unsafe",
      location: "Industrial District",
      description: "Poor lighting and isolated. Avoid after dark.",
      timestamp: "4 hours ago",
      author: "LocalGuide_23",
      votes: 8,
    },
    {
      id: 3,
      type: "safe",
      location: "Tourist Quarter",
      description: "Busy area with police patrols. Many shops and restaurants open late.",
      timestamp: "6 hours ago",
      author: "SafetyFirst",
      votes: 15,
    },
    {
      id: 4,
      type: "unsafe",
      location: "Construction Zone",
      description: "Active construction with blocked sidewalks. Heavy machinery present.",
      timestamp: "1 day ago",
      author: "CityWatcher",
      votes: 6,
    },
  ]

  const safetyStats = [
    { label: "Safe Areas Reported", value: "127", color: "text-green-600" },
    { label: "Unsafe Areas Reported", value: "43", color: "text-red-600" },
    { label: "Community Contributors", value: "892", color: "text-blue-600" },
    { label: "Reports This Week", value: "34", color: "text-purple-600" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8" />
              <div>
                <h1 className="text-2xl font-bold">ResQLink</h1>
                <p className="text-sm opacity-90">Crowd-Sourced Safety Map</p>
              </div>
            </div>
            <Button variant="secondary" size="sm">
              <Users className="h-4 w-4 mr-2" />
              Community
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Explanation Section */}
        <Card className="mb-8 border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <Users className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Community Safety Mapping</h3>
                <p className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
                  Travelers can report events and share their experiences to improve safety for everyone. Mark safe and
                  unsafe areas, submit photos and alerts, and contribute to our community-driven safety network.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="h-5 w-5 text-accent" />
                  Interactive Safety Map
                </CardTitle>
                <CardDescription>Click on areas to mark them as safe or unsafe</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Map Placeholder */}
                <div className="aspect-square bg-gradient-to-br from-green-50 via-yellow-50 to-red-50 dark:from-green-950 dark:via-yellow-950 dark:to-red-950 rounded-lg border-2 border-dashed border-muted-foreground/20 flex items-center justify-center relative">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
                    <p className="text-lg font-medium text-muted-foreground">Crowd-Sourced Safety Map</p>
                    <p className="text-sm text-muted-foreground/70">Click areas to contribute safety data</p>
                  </div>

                  {/* Sample markers */}
                  <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
                  <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg"></div>
                  <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
                </div>

                {/* Area Marking Buttons */}
                <div className="mt-4 flex gap-2">
                  <Button onClick={() => handleMarkArea("safe")} className="flex-1 bg-green-600 hover:bg-green-700">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Mark Safe Area
                  </Button>
                  <Button onClick={() => handleMarkArea("unsafe")} variant="destructive" className="flex-1">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Mark Unsafe Area
                  </Button>
                </div>

                {showConfirmation && (
                  <div className="mt-4 p-3 bg-muted rounded-lg">
                    <p className="text-sm font-medium">Area marked as {selectedArea === "safe" ? "Safe" : "Unsafe"}!</p>
                    <p className="text-xs text-muted-foreground">Thank you for contributing to community safety.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Reporting Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5 text-accent" />
                  Submit Safety Report
                </CardTitle>
                <CardDescription>Share photos, alerts, or safety check-ins with the community</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="Enter location or use current location" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="report">Safety Report</Label>
                  <Textarea
                    id="report"
                    placeholder="Describe the safety situation, hazards, or positive observations..."
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    className="mt-1 min-h-[100px]"
                  />
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Upload className="h-4 w-4 mr-2" />
                    Add Photo
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <MapPin className="h-4 w-4 mr-2" />
                    Use GPS
                  </Button>
                </div>

                <Button onClick={handleSubmitReport} className="w-full" disabled={!reportText.trim()}>
                  <Send className="h-4 w-4 mr-2" />
                  Submit Report
                </Button>
              </CardContent>
            </Card>

            {/* Safety Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-accent" />
                  Community Statistics
                </CardTitle>
                <CardDescription>Safety data contributed by travelers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {safetyStats.map((stat, index) => (
                    <div key={index} className="text-center p-3 border rounded-lg">
                      <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                      <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Community Reports */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent" />
              Recent Community Reports
            </CardTitle>
            <CardDescription>Latest safety updates from fellow travelers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {communityReports.map((report) => (
                <div
                  key={report.id}
                  className={`p-4 rounded-lg border-l-4 ${
                    report.type === "safe"
                      ? "border-l-green-500 bg-green-50 dark:bg-green-950/20"
                      : "border-l-red-500 bg-red-50 dark:bg-red-950/20"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded ${report.type === "safe" ? "bg-green-500" : "bg-red-500"} text-white`}
                      >
                        {report.type === "safe" ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          <AlertTriangle className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <Badge variant="outline" className="text-xs mb-1">
                          {report.location}
                        </Badge>
                        <h4 className="font-medium text-sm">{report.type === "safe" ? "Safe Area" : "Unsafe Area"}</h4>
                      </div>
                    </div>
                    <div className="text-right text-xs text-muted-foreground">
                      <div>{report.timestamp}</div>
                      <div>by {report.author}</div>
                    </div>
                  </div>

                  <p className="text-sm mb-3 leading-relaxed">{report.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="bg-transparent">
                        👍 {report.votes}
                      </Button>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        Reply
                      </Button>
                    </div>
                    <Badge variant={report.type === "safe" ? "default" : "destructive"} className="text-xs">
                      {report.type.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Guidelines */}
        <Card className="mt-8 border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Community Guidelines</h3>
                <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                  <li>• Provide accurate and helpful safety information</li>
                  <li>• Be respectful and considerate in your reports</li>
                  <li>• Include specific details about safety concerns</li>
                  <li>• Update reports if conditions change</li>
                  <li>• Report inappropriate content to moderators</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
