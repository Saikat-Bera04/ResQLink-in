"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Shield, User, Bell, Download, MapPin, Phone, Mail, Lock, Smartphone } from "lucide-react"

export default function ProfilePage() {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    push: true,
    emergencyOnly: false,
  })

  const [downloadProgress, setDownloadProgress] = useState(0)
  const [isDownloading, setIsDownloading] = useState(false)

  const handleNotificationChange = (type: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [type]: !prev[type],
    }))
  }

  const handleDownloadOfflineData = () => {
    setIsDownloading(true)
    setDownloadProgress(0)

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsDownloading(false)
          alert("Offline data downloaded successfully!")
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const profileData = {
    travelerId: "TRV-2024-001234",
    passportNumber: "US123456789",
    expirationDate: "2029-12-15",
    emergencyContact: "Sarah Johnson",
    emergencyPhone: "+1 (555) 123-4567",
    medicalInfo: "No known allergies",
    lastUpdate: "2024-01-15",
  }

  const offlineDataSizes = [
    { name: "Emergency Maps", size: "45 MB", status: "downloaded" },
    { name: "Emergency Numbers", size: "2 MB", status: "downloaded" },
    { name: "Medical Guides", size: "12 MB", status: "available" },
    { name: "Embassy Contacts", size: "5 MB", status: "available" },
    { name: "Translation Phrases", size: "8 MB", status: "available" },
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
                <p className="text-sm opacity-90">Your Profile</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-white text-primary">
              Verified Traveler
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Profile Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-accent" />
              Profile Information
            </CardTitle>
            <CardDescription>Your travel and identification details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="traveler-id">Traveler ID</Label>
                  <Input id="traveler-id" value={profileData.travelerId} readOnly className="mt-1 bg-muted" />
                </div>

                <div>
                  <Label htmlFor="passport-number">Passport Number</Label>
                  <Input id="passport-number" value={profileData.passportNumber} className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="expiration-date">Passport Expiration Date</Label>
                  <Input id="expiration-date" type="date" value={profileData.expirationDate} className="mt-1" />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="emergency-contact">Emergency Contact Name</Label>
                  <Input id="emergency-contact" value={profileData.emergencyContact} className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="emergency-phone">Emergency Contact Phone</Label>
                  <Input id="emergency-phone" value={profileData.emergencyPhone} className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="medical-info">Medical Information</Label>
                  <Input
                    id="medical-info"
                    value={profileData.medicalInfo}
                    placeholder="Allergies, medications, conditions..."
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Last updated: {profileData.lastUpdate}</div>
              <Button>Save Changes</Button>
            </div>
          </CardContent>
        </Card>

        {/* Notification Preferences */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-accent" />
              Notification Preferences
            </CardTitle>
            <CardDescription>Choose how you want to receive emergency alerts and updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium">Notification Methods</h4>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="email-notifications"
                      checked={notifications.email}
                      onCheckedChange={() => handleNotificationChange("email")}
                    />
                    <label
                      htmlFor="email-notifications"
                      className="flex items-center gap-2 text-sm font-medium cursor-pointer"
                    >
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      Email Notifications
                    </label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="sms-notifications"
                      checked={notifications.sms}
                      onCheckedChange={() => handleNotificationChange("sms")}
                    />
                    <label
                      htmlFor="sms-notifications"
                      className="flex items-center gap-2 text-sm font-medium cursor-pointer"
                    >
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      SMS Notifications
                    </label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="push-notifications"
                      checked={notifications.push}
                      onCheckedChange={() => handleNotificationChange("push")}
                    />
                    <label
                      htmlFor="push-notifications"
                      className="flex items-center gap-2 text-sm font-medium cursor-pointer"
                    >
                      <Smartphone className="h-4 w-4 text-muted-foreground" />
                      Push Notifications
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Alert Settings</h4>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="emergency-only"
                      checked={notifications.emergencyOnly}
                      onCheckedChange={() => handleNotificationChange("emergencyOnly")}
                    />
                    <label htmlFor="emergency-only" className="text-sm font-medium cursor-pointer">
                      Emergency alerts only
                    </label>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="alert-frequency">Alert Frequency</Label>
                    <Select defaultValue="immediate">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate</SelectItem>
                        <SelectItem value="hourly">Hourly Summary</SelectItem>
                        <SelectItem value="daily">Daily Summary</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quiet-hours">Quiet Hours</Label>
                    <Select defaultValue="none">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">No Quiet Hours</SelectItem>
                        <SelectItem value="night">10 PM - 6 AM</SelectItem>
                        <SelectItem value="custom">Custom Hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Offline Data */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5 text-accent" />
              Offline Data
            </CardTitle>
            <CardDescription>Download maps and emergency information for offline access</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              {offlineDataSizes.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-sm">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-muted-foreground">{item.size}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={item.status === "downloaded" ? "default" : "outline"} className="text-xs">
                      {item.status === "downloaded" ? "Downloaded" : "Available"}
                    </Badge>
                    {item.status === "available" && (
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Complete Offline Package</h4>
                  <p className="text-sm text-muted-foreground">
                    Download all emergency data for offline access (72 MB total)
                  </p>
                </div>
                <Button onClick={handleDownloadOfflineData} disabled={isDownloading} className="min-w-[140px]">
                  {isDownloading ? (
                    <div className="flex items-center gap-2">
                      <div className="text-xs">{downloadProgress}%</div>
                    </div>
                  ) : (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      Download All
                    </>
                  )}
                </Button>
              </div>

              {isDownloading && (
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${downloadProgress}%` }}
                  ></div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Additional Settings */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-green-600" />
                Location Settings
              </CardTitle>
              <CardDescription>Manage location sharing and privacy</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Location Sharing</p>
                  <p className="text-xs text-muted-foreground">Share location with emergency services</p>
                </div>
                <Checkbox defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">High Accuracy GPS</p>
                  <p className="text-xs text-muted-foreground">Use precise location for emergencies</p>
                </div>
                <Checkbox defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Location History</p>
                  <p className="text-xs text-muted-foreground">Save location data for 30 days</p>
                </div>
                <Checkbox />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-blue-600" />
                Privacy & Security
              </CardTitle>
              <CardDescription>Control data sharing and security settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Data Encryption</p>
                  <p className="text-xs text-muted-foreground">Encrypt all personal data</p>
                </div>
                <Badge variant="default" className="text-xs">
                  Enabled
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Anonymous Analytics</p>
                  <p className="text-xs text-muted-foreground">Help improve ResQLink</p>
                </div>
                <Checkbox defaultChecked />
              </div>

              <Button variant="outline" size="sm" className="w-full bg-transparent">
                <Lock className="h-4 w-4 mr-2" />
                Change Password
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Account Actions */}
        <Card className="mt-8 border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-1">Account Management</h3>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">Export your data or delete your account</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="bg-transparent">
                  Export Data
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                >
                  Delete Account
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
