"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Map, Navigation, MapPin, Building, Phone, Clock, Route, AlertTriangle } from "lucide-react"

export default function EvacuationPage() {
  const [selectedRoute, setSelectedRoute] = useState("primary")

  const evacuationRoutes = [
    {
      id: "primary",
      name: "Primary Route",
      distance: "2.3 km",
      duration: "8 minutes",
      status: "clear",
      instructions: [
        "Head north on Main Street for 500m",
        "Turn right onto Oak Avenue",
        "Continue straight for 1.2km",
        "Turn left onto Safety Boulevard",
        "Arrive at Central Evacuation Point",
      ],
    },
    {
      id: "alternate",
      name: "Alternate Route",
      distance: "3.1 km",
      duration: "12 minutes",
      status: "congested",
      instructions: [
        "Head south on Main Street for 300m",
        "Turn left onto Pine Street",
        "Follow Pine Street for 1.8km",
        "Turn right onto Emergency Way",
        "Arrive at Secondary Evacuation Point",
      ],
    },
  ]

  const shelters = [
    {
      name: "Central Community Center",
      address: "123 Safety Boulevard",
      capacity: "500 people",
      distance: "2.3 km",
      amenities: ["Medical Aid", "Food", "Water", "Communications"],
    },
    {
      name: "Municipal Sports Complex",
      address: "456 Emergency Way",
      capacity: "800 people",
      distance: "3.1 km",
      amenities: ["Medical Aid", "Food", "Water", "Shelter", "Power"],
    },
    {
      name: "Regional Hospital",
      address: "789 Health Drive",
      capacity: "200 people",
      distance: "1.8 km",
      amenities: ["Medical Care", "Emergency Services"],
    },
  ]

  const hospitals = [
    {
      name: "City General Hospital",
      address: "789 Health Drive",
      phone: "+1 (555) 123-4567",
      distance: "1.8 km",
      specialties: ["Emergency", "Trauma", "ICU"],
    },
    {
      name: "Regional Medical Center",
      address: "321 Medical Plaza",
      phone: "+1 (555) 987-6543",
      distance: "4.2 km",
      specialties: ["Emergency", "Surgery", "Pediatrics"],
    },
  ]

  const embassyRoutes = [
    {
      name: "US Embassy",
      address: "100 Embassy Row",
      phone: "+1 (555) 111-2222",
      distance: "5.7 km",
      status: "Open 24/7",
    },
    {
      name: "Canadian Consulate",
      address: "200 Diplomatic Circle",
      phone: "+1 (555) 333-4444",
      distance: "6.2 km",
      status: "Emergency Hours",
    },
  ]

  const currentRoute = evacuationRoutes.find((route) => route.id === selectedRoute)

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
                <p className="text-sm opacity-90">Evacuation Routes</p>
              </div>
            </div>
            <Button variant="secondary" size="sm">
              <Navigation className="h-4 w-4 mr-2" />
              Live Navigation
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="h-5 w-5 text-accent" />
                  Evacuation Map
                </CardTitle>
                <CardDescription>Real-time evacuation routes and safe zones</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Map Placeholder */}
                <div className="aspect-square bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 rounded-lg border-2 border-dashed border-muted-foreground/20 flex items-center justify-center">
                  <div className="text-center">
                    <Map className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
                    <p className="text-lg font-medium text-muted-foreground">Interactive Map</p>
                    <p className="text-sm text-muted-foreground/70">Loading evacuation routes...</p>
                  </div>
                </div>

                {/* Route Selection */}
                <div className="mt-4 flex gap-2">
                  {evacuationRoutes.map((route) => (
                    <Button
                      key={route.id}
                      variant={selectedRoute === route.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedRoute(route.id)}
                      className="flex-1"
                    >
                      <Route className="h-4 w-4 mr-2" />
                      {route.name}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation Instructions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="h-5 w-5 text-accent" />
                  Step-by-Step Navigation
                </CardTitle>
                <CardDescription>
                  {currentRoute?.name} - {currentRoute?.distance} ({currentRoute?.duration})
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{currentRoute?.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{currentRoute?.distance}</span>
                    </div>
                    <Badge variant={currentRoute?.status === "clear" ? "default" : "secondary"} className="ml-auto">
                      {currentRoute?.status === "clear" ? "Clear Route" : "Traffic Congestion"}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    {currentRoute?.instructions.map((instruction, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-lg border">
                        <div className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <p className="text-sm leading-relaxed">{instruction}</p>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full" size="lg">
                    <Navigation className="h-4 w-4 mr-2" />
                    Start Navigation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Emergency Locations */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {/* Shelters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5 text-green-600" />
                Suggested Shelters
              </CardTitle>
              <CardDescription>Safe evacuation points and shelters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {shelters.map((shelter, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{shelter.name}</h4>
                      <Badge variant="outline" className="text-xs">
                        {shelter.distance}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{shelter.address}</p>
                    <p className="text-xs font-medium mb-2">Capacity: {shelter.capacity}</p>
                    <div className="flex flex-wrap gap-1">
                      {shelter.amenities.map((amenity, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Hospitals */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-red-600" />
                Hospitals
              </CardTitle>
              <CardDescription>Medical facilities and emergency care</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {hospitals.map((hospital, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{hospital.name}</h4>
                      <Badge variant="outline" className="text-xs">
                        {hospital.distance}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{hospital.address}</p>
                    <p className="text-xs font-medium mb-2">{hospital.phone}</p>
                    <div className="flex flex-wrap gap-1">
                      {hospital.specialties.map((specialty, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Embassy Routes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Embassy Routes
              </CardTitle>
              <CardDescription>Diplomatic assistance and consular services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {embassyRoutes.map((embassy, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{embassy.name}</h4>
                      <Badge variant="outline" className="text-xs">
                        {embassy.distance}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{embassy.address}</p>
                    <p className="text-xs font-medium mb-2">{embassy.phone}</p>
                    <Badge variant={embassy.status.includes("24/7") ? "default" : "secondary"} className="text-xs">
                      {embassy.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Emergency Notice */}
        <Card className="mt-8 border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Emergency Evacuation Notice</h3>
                <p className="text-sm text-yellow-700 dark:text-yellow-300 leading-relaxed">
                  Follow official evacuation orders and designated routes. Stay calm, help others when possible, and
                  maintain communication with emergency services. Your safety is the top priority.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
