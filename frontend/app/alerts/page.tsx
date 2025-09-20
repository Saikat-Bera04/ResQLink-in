"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Shield, AlertTriangle, Cloud, Activity, Users, Globe, Clock, Filter } from "lucide-react"

export default function AlertsPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["Weather", "Political", "Health", "Safety"])
  const [selectedLanguage, setSelectedLanguage] = useState("english")

  const categories = [
    { id: "Weather", label: "Weather", icon: Cloud, color: "bg-blue-500" },
    { id: "Political", label: "Political", icon: Users, color: "bg-red-500" },
    { id: "Health", label: "Health", icon: Activity, color: "bg-green-500" },
    { id: "Safety", label: "Safety", icon: Shield, color: "bg-yellow-500" },
  ]

  const mockAlerts = [
    {
      id: 1,
      category: "Weather",
      title: "Severe Storm Warning",
      description: "Severe thunderstorm warning issued for downtown area. Heavy rain and strong winds expected.",
      timestamp: "10:30 AM",
      date: "Today",
      severity: "high",
      location: "Downtown District",
    },
    {
      id: 2,
      category: "Political",
      title: "Civil Unrest Reported",
      description: "Civil unrest reported in city center. Avoid the area and seek alternative routes.",
      timestamp: "9:15 AM",
      date: "Today",
      severity: "high",
      location: "City Center",
    },
    {
      id: 3,
      category: "Health",
      title: "Health Advisory Update",
      description: "Updated health guidelines for travelers. Vaccination requirements may apply.",
      timestamp: "8:45 AM",
      date: "Today",
      severity: "medium",
      location: "All Areas",
    },
    {
      id: 4,
      category: "Safety",
      title: "Increased Security Measures",
      description: "Enhanced security protocols at transportation hubs. Allow extra time for travel.",
      timestamp: "7:20 AM",
      date: "Today",
      severity: "medium",
      location: "Airport & Train Stations",
    },
    {
      id: 5,
      category: "Weather",
      title: "Flood Warning",
      description: "Flash flood warning for low-lying areas. Avoid driving through flooded roads.",
      timestamp: "11:45 PM",
      date: "Yesterday",
      severity: "high",
      location: "Riverside District",
    },
    {
      id: 6,
      category: "Safety",
      title: "Road Closure Notice",
      description: "Major highway closed due to emergency repairs. Use alternative routes.",
      timestamp: "6:30 PM",
      date: "Yesterday",
      severity: "low",
      location: "Highway 101",
    },
  ]

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  const filteredAlerts = mockAlerts.filter((alert) => selectedCategories.includes(alert.category))

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "border-l-destructive bg-destructive/5"
      case "medium":
        return "border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/20"
      case "low":
        return "border-l-blue-500 bg-blue-50 dark:bg-blue-950/20"
      default:
        return "border-l-muted"
    }
  }

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find((cat) => cat.id === category)
    if (!categoryData) return AlertTriangle
    return categoryData.icon
  }

  const getCategoryColor = (category: string) => {
    const categoryData = categories.find((cat) => cat.id === category)
    return categoryData?.color || "bg-gray-500"
  }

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
                <p className="text-sm opacity-90">Emergency Alerts</p>
              </div>
            </div>
            <Button variant="secondary" size="sm">
              <Globe className="h-4 w-4 mr-2" />
              Translate
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Controls Section */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Category Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-accent" />
                Filter by Category
              </CardTitle>
              <CardDescription>Select alert categories to display</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {categories.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={category.id}
                        checked={selectedCategories.includes(category.id)}
                        onCheckedChange={() => handleCategoryToggle(category.id)}
                      />
                      <label
                        htmlFor={category.id}
                        className="flex items-center gap-2 text-sm font-medium cursor-pointer"
                      >
                        <div className={`p-1 rounded ${category.color} text-white`}>
                          <IconComponent className="h-3 w-3" />
                        </div>
                        {category.label}
                      </label>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Language Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-accent" />
                Language Settings
              </CardTitle>
              <CardDescription>Choose your preferred language for alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Alert Language</label>
                  <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="spanish">Spanish</SelectItem>
                      <SelectItem value="french">French</SelectItem>
                      <SelectItem value="german">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Auto-Translate Alerts
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-accent" />
              Emergency Alerts Timeline
            </CardTitle>
            <CardDescription>Showing {filteredAlerts.length} alerts based on your filters</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {filteredAlerts.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No alerts match your current filters</p>
                  <p className="text-sm">Try selecting different categories</p>
                </div>
              ) : (
                filteredAlerts.map((alert) => {
                  const IconComponent = getCategoryIcon(alert.category)
                  return (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-lg border-l-4 ${getSeverityColor(alert.severity)} transition-all hover:shadow-md`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded ${getCategoryColor(alert.category)} text-white`}>
                            <IconComponent className="h-4 w-4" />
                          </div>
                          <div>
                            <Badge variant="outline" className="text-xs mb-1">
                              {alert.category}
                            </Badge>
                            <h3 className="font-semibold text-sm">{alert.title}</h3>
                          </div>
                        </div>
                        <div className="text-right text-xs text-muted-foreground">
                          <div className="flex items-center gap-1 mb-1">
                            <Clock className="h-3 w-3" />
                            {alert.timestamp}
                          </div>
                          <div>{alert.date}</div>
                        </div>
                      </div>

                      <p className="text-sm mb-3 leading-relaxed">{alert.description}</p>

                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">📍 {alert.location}</div>
                        <Badge
                          variant={
                            alert.severity === "high"
                              ? "destructive"
                              : alert.severity === "medium"
                                ? "secondary"
                                : "outline"
                          }
                          className="text-xs"
                        >
                          {alert.severity.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  )
                })
              )}
            </div>

            {filteredAlerts.length > 0 && (
              <div className="flex justify-center mt-6">
                <Button variant="outline">Load More Alerts</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Alert Statistics */}
        <div className="grid md:grid-cols-4 gap-4 mt-8">
          {categories.map((category) => {
            const count = filteredAlerts.filter((alert) => alert.category === category.id).length
            const IconComponent = category.icon
            return (
              <Card key={category.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded ${category.color} text-white`}>
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{count}</p>
                      <p className="text-xs text-muted-foreground">{category.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
