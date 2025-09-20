"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, MapPin, AlertTriangle, Phone, Clock, Navigation, Users, Settings } from "lucide-react"

export default function DashboardPage() {
  const [currentLocation, setCurrentLocation] = useState("Loading...")
  const [safetyStatus, setSafetyStatus] = useState<"Safe" | "Warning" | "Danger">("Safe")
  const [sosPressed, setSosPressed] = useState(false)
  const [currentTime, setCurrentTime] = useState("")

  // Mock location data and time initialization
  useEffect(() => {
    // Set initial time on client side only
    setCurrentTime(new Date().toLocaleTimeString())
    
    setTimeout(() => {
      setCurrentLocation("40.7128° N, 74.0060° W")
    }, 1000)

    // Update time every minute
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString())
    }, 60000)

    return () => clearInterval(timeInterval)
  }, [])

  const handleSOS = () => {
    setSosPressed(true)
    setTimeout(() => setSosPressed(false), 3000)
  }

  const mockAlerts = [
    {
      id: 1,
      type: "Weather",
      message: "Severe thunderstorm warning issued for your area",
      time: "2 minutes ago",
      severity: "high",
    },
    {
      id: 2,
      type: "Traffic",
      message: "Major road closure on Highway 101 due to accident",
      time: "15 minutes ago",
      severity: "medium",
    },
    {
      id: 3,
      type: "Safety",
      message: "Increased security presence at downtown area",
      time: "1 hour ago",
      severity: "low",
    },
  ]

  const getSafetyStatusColor = (status: string) => {
    switch (status) {
      case "Safe":
        return "bg-green-500 text-white"
      case "Warning":
        return "bg-yellow-500 text-white"
      case "Danger":
        return "bg-red-500 text-white"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  const getAlertSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "border-l-red-500 bg-red-50 dark:bg-red-950/20"
      case "medium":
        return "border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/20"
      case "low":
        return "border-l-blue-500 bg-blue-50 dark:bg-blue-950/20"
      default:
        return "border-l-muted"
    }
  }

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Home Dashboard</h1>
          <p className="text-muted-foreground">Your emergency safety overview</p>
        </div>
        <Button variant="outline" size="sm" className="self-start sm:self-auto">
          <Settings className="h-4 w-4 mr-2" />
          Settings
        </Button>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Current Location */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <MapPin className="h-5 w-5 text-cyan-600" />
              Current Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-2">GPS Coordinates</p>
            <p className="font-mono text-sm">{currentLocation}</p>
            <Button variant="outline" size="sm" className="mt-3 bg-transparent">
              <Navigation className="h-4 w-4 mr-2" />
              Update Location
            </Button>
          </CardContent>
        </Card>

        {/* Safety Status */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Shield className="h-5 w-5 text-cyan-600" />
              Safety Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className={`${getSafetyStatusColor(safetyStatus)} text-lg px-4 py-2 mb-3`}>{safetyStatus}</Badge>
            <p className="text-sm text-muted-foreground">Based on current location and real-time data</p>
          </CardContent>
        </Card>

        {/* Emergency SOS */}
        <Card className="border-red-200 dark:border-red-800 sm:col-span-2 lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Phone className="h-5 w-5 text-red-600" />
              Emergency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleSOS}
              className="w-full bg-red-600 hover:bg-red-700 text-white text-base sm:text-lg py-4 sm:py-6"
              disabled={sosPressed}
            >
              {sosPressed ? "Sending SOS..." : "SOS - Tap in Emergency!"}
            </Button>
            {sosPressed && (
              <p className="text-sm text-muted-foreground mt-2 text-center">Emergency services and contacts notified</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
        {/* Urgent Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-cyan-600" />
              Urgent Alerts
            </CardTitle>
            <CardDescription>Real-time safety notifications for your area</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {mockAlerts.map((alert) => (
                <div key={alert.id} className={`p-4 rounded-lg border-l-4 ${getAlertSeverityColor(alert.severity)}`}>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      {alert.type}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {alert.time}
                    </div>
                  </div>
                  <p className="text-sm">{alert.message}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Alerts
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-cyan-600" />
              Quick Actions
            </CardTitle>
            <CardDescription>Access emergency features and safety tools</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Button variant="outline" className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 bg-transparent text-xs sm:text-sm">
                <MapPin className="h-5 w-5 sm:h-6 sm:w-6" />
                <span>Evacuation Routes</span>
              </Button>
              <Button variant="outline" className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 bg-transparent text-xs sm:text-sm">
                <AlertTriangle className="h-5 w-5 sm:h-6 sm:w-6" />
                <span>Safety Map</span>
              </Button>
              <Button variant="outline" className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 bg-transparent text-xs sm:text-sm">
                <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
                <span>Emergency Contacts</span>
              </Button>
              <Button variant="outline" className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 bg-transparent text-xs sm:text-sm">
                <Shield className="h-5 w-5 sm:h-6 sm:w-6" />
                <span>Safety Resources</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Bar */}
      <Card>
        <CardContent className="py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <span className="text-xs sm:text-sm">Connected to Emergency Services</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <span className="text-xs sm:text-sm">Location Services Active</span>
              </div>
            </div>
            <div className="text-muted-foreground text-xs sm:text-sm">
              Last updated: {currentTime || "Loading..."}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
