"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Shield, Globe, Phone, Users, MapPin, AlertTriangle } from "lucide-react"

export default function OnboardingPage() {
  const [formData, setFormData] = useState({
    language: "",
    highContrast: false,
    largeText: false,
    contactName: "",
    relationship: "",
    phoneNumber: "",
    email: "",
    locationConsent: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Setup completed:", formData)
    // Handle form submission
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header Section */}
      <div className="relative bg-primary text-primary-foreground">
        <div className="absolute inset-0 bg-[url('/travelers-walking-safely-through-airport-terminal.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="relative container mx-auto px-4 py-12 sm:py-16 text-center">
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <Shield className="h-10 w-10 sm:h-12 sm:w-12 mr-2 sm:mr-3" />
            <h1 className="text-3xl sm:text-4xl font-bold">ResQLink</h1>
          </div>
          <p className="text-lg sm:text-xl mb-2 text-balance px-2">Connecting travelers to safety instantly</p>
          <p className="text-base sm:text-lg opacity-90">Your Safety, Our Priority</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 sm:py-12 max-w-4xl">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-balance px-2">Welcome to ResQLink - Get Started</h2>
          <p className="text-muted-foreground text-base sm:text-lg text-pretty px-2">
            Set up your safety profile in just a few steps to ensure you're protected wherever you travel.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <Card className="text-center">
            <CardHeader>
              <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-accent" />
              <CardTitle className="text-lg">Instant Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Receive real-time emergency notifications and safety updates for your location.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Users className="h-8 w-8 mx-auto mb-2 text-accent" />
              <CardTitle className="text-lg">Emergency Contacts</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Connect with family, friends, and local emergency services instantly.</CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Phone className="h-8 w-8 mx-auto mb-2 text-accent" />
              <CardTitle className="text-lg">24/7 Support</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Access round-the-clock assistance and guidance when you need it most.</CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Setup Form */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
              <Globe className="h-5 w-5" />
              Complete Your Safety Setup
            </CardTitle>
            <CardDescription className="text-sm sm:text-base">
              Configure your preferences and emergency contacts to get the most out of ResQLink.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* Language and Accessibility Preferences */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Language & Accessibility Preferences</h3>

                <div className="space-y-2">
                  <Label htmlFor="language">Preferred Language</Label>
                  <Select onValueChange={(value) => handleInputChange("language", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="spanish">Spanish</SelectItem>
                      <SelectItem value="french">French</SelectItem>
                      <SelectItem value="german">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>Accessibility Options</Label>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="highContrast"
                      checked={formData.highContrast}
                      onCheckedChange={(checked) => handleInputChange("highContrast", checked as boolean)}
                    />
                    <Label htmlFor="highContrast" className="text-sm font-normal">
                      High Contrast Mode
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="largeText"
                      checked={formData.largeText}
                      onCheckedChange={(checked) => handleInputChange("largeText", checked as boolean)}
                    />
                    <Label htmlFor="largeText" className="text-sm font-normal">
                      Large Text
                    </Label>
                  </div>
                </div>
              </div>

              {/* Emergency Contact Registration */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Emergency Contact Registration</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactName">Contact Name</Label>
                    <Input
                      id="contactName"
                      placeholder="Enter contact name"
                      value={formData.contactName}
                      onChange={(e) => handleInputChange("contactName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="relationship">Relationship</Label>
                    <Input
                      id="relationship"
                      placeholder="e.g., Spouse, Parent, Friend"
                      value={formData.relationship}
                      onChange={(e) => handleInputChange("relationship", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number</Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phoneNumber}
                      onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="contact@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Location Consent */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Location Sharing Consent
                </h3>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="locationConsent"
                    checked={formData.locationConsent}
                    onCheckedChange={(checked) => handleInputChange("locationConsent", checked as boolean)}
                  />
                  <Label htmlFor="locationConsent" className="text-sm font-normal leading-relaxed">
                    I consent to share my location with emergency services and my emergency contacts in case of an
                    emergency. This helps ensure faster response times and better assistance during critical situations.
                  </Label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row gap-3">
                <Button
                  type="submit"
                  className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  size="lg"
                >
                  Complete Setup
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  size="lg"
                  onClick={() => window.location.href = '/login'}
                >
                  Already have an account?
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-12 text-muted-foreground">
          <p className="text-sm">
            By continuing, you agree to our{" "}
            <a href="#" className="text-primary hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-primary hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
