"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Phone, MessageCircle, AlertTriangle, Users, Clock, MapPin, Mail, Send } from "lucide-react"

export default function SOSPage() {
  const [sosActive, setSosActive] = useState(false)
  const [sosTimer, setSosTimer] = useState(0)

  const handleSOSPress = () => {
    setSosActive(true)
    setSosTimer(10)

    // Simulate countdown
    const countdown = setInterval(() => {
      setSosTimer((prev) => {
        if (prev <= 1) {
          clearInterval(countdown)
          setSosActive(false)
          // Here would trigger actual SOS signal
          alert("SOS signal sent to emergency services and contacts!")
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const emergencyContacts = [
    {
      name: "Sarah Johnson",
      relationship: "Emergency Contact",
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@email.com",
      status: "Primary",
    },
    {
      name: "Michael Chen",
      relationship: "Family Member",
      phone: "+1 (555) 987-6543",
      email: "m.chen@email.com",
      status: "Secondary",
    },
    {
      name: "Dr. Emily Rodriguez",
      relationship: "Medical Contact",
      phone: "+1 (555) 456-7890",
      email: "dr.rodriguez@hospital.com",
      status: "Medical",
    },
  ]

  const emergencyServices = [
    {
      name: "Emergency Services",
      number: "911",
      description: "Police, Fire, Medical Emergency",
      available: "24/7",
    },
    {
      name: "Local Police",
      number: "+1 (555) 100-0911",
      description: "Non-emergency police line",
      available: "24/7",
    },
    {
      name: "Poison Control",
      number: "+1 (800) 222-1222",
      description: "Poison emergency hotline",
      available: "24/7",
    },
  ]

  const embassyContacts = [
    {
      name: "US Embassy Emergency",
      number: "+1 (555) 111-2222",
      description: "American Citizens Services",
      available: "24/7 Emergency Line",
    },
    {
      name: "Canadian Consulate",
      number: "+1 (555) 333-4444",
      description: "Consular Emergency Services",
      available: "Emergency Hours",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
      <div className="bg-destructive text-destructive-foreground">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8" />
              <div>
                <h1 className="text-2xl font-bold">ResQLink</h1>
                <p className="text-sm opacity-90">SOS & Emergency Contact</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-white text-destructive">
              Emergency Mode
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* SOS Button Section */}
        <Card className="mb-8 border-destructive/20 bg-destructive/5">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <AlertTriangle className="h-8 w-8 text-destructive" />
              Emergency SOS
            </CardTitle>
            <CardDescription className="text-lg">
              Press and hold the button below to send emergency alert
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            {/* Main SOS Button */}
            <div className="flex justify-center">
              <Button
                size="lg"
                className={`h-32 w-32 rounded-full text-2xl font-bold transition-all duration-300 ${
                  sosActive
                    ? "bg-yellow-500 hover:bg-yellow-600 animate-pulse"
                    : "bg-destructive hover:bg-destructive/90"
                } shadow-lg hover:shadow-xl`}
                onClick={handleSOSPress}
                disabled={sosActive}
              >
                {sosActive ? (
                  <div className="text-center">
                    <div className="text-3xl font-bold">{sosTimer}</div>
                    <div className="text-sm">Sending...</div>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="text-xl">SOS</div>
                    <div className="text-sm">Emergency</div>
                  </div>
                )}
              </Button>
            </div>

            {sosActive && (
              <div className="text-center space-y-2">
                <p className="text-lg font-semibold text-destructive">Sending SOS signal in {sosTimer} seconds...</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSosActive(false)
                    setSosTimer(0)
                  }}
                >
                  Cancel
                </Button>
              </div>
            )}

            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong>Automatic SMS/email updates</strong> are sent to your family and embassy when SOS is activated.
                Your location and emergency details will be shared with emergency services.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-green-600" />
                Call Emergency Services
              </CardTitle>
              <CardDescription>Direct contact with emergency responders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {emergencyServices.map((service, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium text-sm">{service.name}</h4>
                    <p className="text-xs text-muted-foreground">{service.description}</p>
                    <Badge variant="outline" className="text-xs mt-1">
                      {service.available}
                    </Badge>
                  </div>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <Phone className="h-4 w-4 mr-1" />
                    {service.number}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-blue-600" />
                Chat with Embassy
              </CardTitle>
              <CardDescription>Consular assistance and support</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {embassyContacts.map((embassy, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium text-sm">{embassy.name}</h4>
                    <p className="text-xs text-muted-foreground">{embassy.description}</p>
                    <Badge variant="outline" className="text-xs mt-1">
                      {embassy.available}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      Chat
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Emergency Contacts */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-accent" />
              Your Emergency Contacts
            </CardTitle>
            <CardDescription>Personal contacts who will be notified in emergencies</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {emergencyContacts.map((contact, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold">{contact.name}</h4>
                      <p className="text-sm text-muted-foreground">{contact.relationship}</p>
                    </div>
                    <Badge variant={contact.status === "Primary" ? "default" : "secondary"} className="text-xs">
                      {contact.status}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{contact.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="truncate">{contact.email}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Send className="h-4 w-4 mr-1" />
                      Message
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Current Status */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                  <MapPin className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Location Sharing</p>
                  <p className="text-xs text-muted-foreground">Active</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-full">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Last Check-in</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-full">
                  <Shield className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Safety Status</p>
                  <p className="text-xs text-muted-foreground">Monitoring</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Emergency Instructions */}
        <Card className="mt-8 border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Emergency Instructions</h3>
                <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                  <li>• Press SOS button only in genuine emergencies</li>
                  <li>• Stay calm and provide clear information to responders</li>
                  <li>• Keep your phone charged and location services enabled</li>
                  <li>• Follow instructions from emergency services personnel</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
