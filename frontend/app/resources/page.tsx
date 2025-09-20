"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Shield, BookOpen, Heart, Building, Phone, ChevronDown, ChevronRight, Download, Search } from "lucide-react"

export default function ResourcesPage() {
  const [openSections, setOpenSections] = useState<string[]>([])

  const toggleSection = (sectionId: string) => {
    setOpenSections((prev) => (prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId]))
  }

  const emergencyChecklists = [
    {
      id: "earthquake",
      title: "Earthquake Survival Tips",
      category: "Natural Disaster",
      priority: "high",
      steps: [
        "Drop to your hands and knees immediately",
        "Take cover under a sturdy desk or table if available",
        "Hold on to your shelter and protect your head and neck",
        "Stay away from windows, mirrors, and heavy objects",
        "If outdoors, move away from buildings, trees, and power lines",
        "After shaking stops, evacuate if building is damaged",
        "Check for injuries and provide first aid if needed",
        "Listen to emergency broadcasts for updates",
      ],
    },
    {
      id: "flood",
      title: "Flood Safety Guide",
      category: "Natural Disaster",
      priority: "high",
      steps: [
        "Move to higher ground immediately",
        "Avoid walking or driving through flood waters",
        "Stay away from downed power lines",
        "Listen to emergency broadcasts",
        "If trapped in building, go to highest floor",
        "Signal for help from windows or roof",
        "Do not drink flood water",
        "Wait for official all-clear before returning",
      ],
    },
    {
      id: "fire",
      title: "Fire Emergency Response",
      category: "Emergency Response",
      priority: "high",
      steps: [
        "Alert others and call emergency services",
        "Stay low to avoid smoke inhalation",
        "Feel doors before opening - if hot, find another exit",
        "Use stairs, never elevators",
        "If clothes catch fire: stop, drop, and roll",
        "Once outside, stay out and meet at designated area",
        "Account for all family members/colleagues",
        "Provide information to firefighters",
      ],
    },
    {
      id: "severe-weather",
      title: "Severe Weather Preparedness",
      category: "Natural Disaster",
      priority: "medium",
      steps: [
        "Monitor weather alerts and warnings",
        "Secure outdoor objects that could become projectiles",
        "Stay indoors and away from windows",
        "Have emergency supplies ready",
        "Know your evacuation routes",
        "Charge electronic devices",
        "Fill bathtubs with water for emergency use",
        "Stay tuned to weather updates",
      ],
    },
  ]

  const firstAidInstructions = [
    {
      id: "cpr",
      title: "CPR Basics",
      category: "Life-Saving",
      priority: "critical",
      steps: [
        "Check for responsiveness - tap shoulders and shout",
        "Call 911 or have someone else call",
        "Place person on firm, flat surface",
        "Tilt head back, lift chin to open airway",
        "Place heel of hand on center of chest between nipples",
        "Place other hand on top, interlace fingers",
        "Push hard and fast at least 2 inches deep",
        "Allow complete chest recoil between compressions",
        "Give 30 compressions at 100-120 per minute",
        "Give 2 rescue breaths, then repeat cycle",
      ],
    },
    {
      id: "wound-care",
      title: "Wound Care",
      category: "Basic First Aid",
      priority: "medium",
      steps: [
        "Wash your hands thoroughly",
        "Stop the bleeding by applying direct pressure",
        "Clean the wound gently with water",
        "Apply antibiotic ointment if available",
        "Cover with sterile bandage or clean cloth",
        "Change dressing daily or if it becomes wet/dirty",
        "Watch for signs of infection (redness, swelling, pus)",
        "Seek medical attention for deep or large wounds",
      ],
    },
    {
      id: "choking",
      title: "Choking Response",
      category: "Life-Saving",
      priority: "critical",
      steps: [
        "Ask 'Are you choking?' - if they can't speak, act immediately",
        "Stand behind the person",
        "Place arms around their waist",
        "Make a fist with one hand above the navel",
        "Grasp fist with other hand",
        "Give quick upward thrusts into the abdomen",
        "Continue until object is expelled or person becomes unconscious",
        "If unconscious, begin CPR",
      ],
    },
    {
      id: "burns",
      title: "Burn Treatment",
      category: "Basic First Aid",
      priority: "medium",
      steps: [
        "Remove person from heat source",
        "Cool the burn with cool (not cold) water for 10-20 minutes",
        "Remove jewelry/clothing before swelling occurs",
        "Do not break blisters",
        "Cover with sterile, non-adhesive bandage",
        "Take over-the-counter pain medication if needed",
        "Seek medical attention for severe burns",
        "Watch for signs of infection",
      ],
    },
  ]

  const embassies = [
    {
      name: "United States Embassy",
      address: "100 Embassy Row, Diplomatic Quarter",
      phone: "+1 (555) 111-2222",
      emergency: "+1 (555) 111-9999",
      services: ["Passport Services", "Citizen Services", "Notarial Services", "Emergency Assistance"],
      hours: "Mon-Fri 8:00-17:00",
    },
    {
      name: "Canadian Embassy",
      address: "200 Diplomatic Circle, Embassy District",
      phone: "+1 (555) 333-4444",
      emergency: "+1 (555) 333-9999",
      services: ["Consular Services", "Emergency Travel Documents", "Legal Assistance"],
      hours: "Mon-Fri 9:00-16:00",
    },
    {
      name: "British Embassy",
      address: "300 Commonwealth Avenue, Diplomatic Zone",
      phone: "+44 (555) 555-6666",
      emergency: "+44 (555) 555-9999",
      services: ["British Nationals Services", "Visa Services", "Emergency Support"],
      hours: "Mon-Fri 8:30-16:30",
    },
  ]

  const hospitals = [
    {
      name: "City General Hospital",
      address: "789 Health Drive, Medical District",
      phone: "+1 (555) 123-4567",
      emergency: "911",
      specialties: ["Emergency Medicine", "Trauma Center", "ICU", "Surgery"],
      level: "Level 1 Trauma Center",
      distance: "1.8 km",
    },
    {
      name: "Regional Medical Center",
      address: "321 Medical Plaza, Healthcare Complex",
      phone: "+1 (555) 987-6543",
      emergency: "911",
      specialties: ["Emergency Care", "Cardiology", "Pediatrics", "Orthopedics"],
      level: "Level 2 Trauma Center",
      distance: "4.2 km",
    },
    {
      name: "International Hospital",
      address: "456 International Boulevard, Medical Zone",
      phone: "+1 (555) 456-7890",
      emergency: "911",
      specialties: ["Multilingual Staff", "Travel Medicine", "Emergency Care", "Pharmacy"],
      level: "International Standards",
      distance: "3.5 km",
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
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
                <p className="text-sm opacity-90">Emergency Resources</p>
              </div>
            </div>
            <Button variant="secondary" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download Guide
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Emergency Checklists */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-accent" />
              Emergency Checklists
            </CardTitle>
            <CardDescription>Step-by-step guides for emergency situations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {emergencyChecklists.map((checklist) => (
                <Collapsible
                  key={checklist.id}
                  open={openSections.includes(checklist.id)}
                  onOpenChange={() => toggleSection(checklist.id)}
                >
                  <CollapsibleTrigger asChild>
                    <Button variant="outline" className="w-full justify-between p-4 h-auto bg-transparent">
                      <div className="flex items-center gap-3">
                        <div className="text-left">
                          <h3 className="font-semibold">{checklist.title}</h3>
                          <p className="text-sm text-muted-foreground">{checklist.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getPriorityColor(checklist.priority)}>
                          {checklist.priority.toUpperCase()}
                        </Badge>
                        {openSections.includes(checklist.id) ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </div>
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-4">
                    <div className="pl-4 border-l-2 border-muted">
                      <ol className="space-y-2">
                        {checklist.steps.map((step, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                              {index + 1}
                            </span>
                            <span className="text-sm leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* First Aid Instructions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-600" />
              Medical First-Aid Instructions
            </CardTitle>
            <CardDescription>Essential first aid procedures and medical emergency response</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {firstAidInstructions.map((instruction) => (
                <Collapsible
                  key={instruction.id}
                  open={openSections.includes(instruction.id)}
                  onOpenChange={() => toggleSection(instruction.id)}
                >
                  <CollapsibleTrigger asChild>
                    <Button variant="outline" className="w-full justify-between p-4 h-auto bg-transparent">
                      <div className="flex items-center gap-3">
                        <div className="text-left">
                          <h3 className="font-semibold">{instruction.title}</h3>
                          <p className="text-sm text-muted-foreground">{instruction.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getPriorityColor(instruction.priority)}>
                          {instruction.priority.toUpperCase()}
                        </Badge>
                        {openSections.includes(instruction.id) ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </div>
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-4">
                    <div className="pl-4 border-l-2 border-red-200">
                      <ol className="space-y-2">
                        {instruction.steps.map((step, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                              {index + 1}
                            </span>
                            <span className="text-sm leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Directory Section */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Embassy Directory */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5 text-blue-600" />
                Embassy Directory
              </CardTitle>
              <CardDescription>Diplomatic missions and consular services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {embassies.map((embassy, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div>
                      <h4 className="font-semibold">{embassy.name}</h4>
                      <p className="text-sm text-muted-foreground">{embassy.address}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>General: {embassy.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-red-600" />
                        <span>Emergency: {embassy.emergency}</span>
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Hours: </span>
                        {embassy.hours}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Services:</p>
                      <div className="flex flex-wrap gap-1">
                        {embassy.services.map((service, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Hospital Directory */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-600" />
                Hospital Directory
              </CardTitle>
              <CardDescription>Medical facilities and emergency care centers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {hospitals.map((hospital, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{hospital.name}</h4>
                        <p className="text-sm text-muted-foreground">{hospital.address}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {hospital.distance}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>General: {hospital.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-red-600" />
                        <span>Emergency: {hospital.emergency}</span>
                      </div>
                      <div className="text-sm">
                        <Badge variant="default" className="text-xs">
                          {hospital.level}
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-1">
                        {hospital.specialties.map((specialty, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Reference */}
        <Card className="mt-8 border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <Search className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Quick Reference</h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm text-green-700 dark:text-green-300">
                  <div>
                    <p className="font-medium mb-1">Emergency Numbers:</p>
                    <p>Police/Fire/Medical: 911</p>
                    <p>Poison Control: 1-800-222-1222</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Remember ABC:</p>
                    <p>Airway, Breathing, Circulation</p>
                    <p>Check responsiveness first</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Stay Prepared:</p>
                    <p>Keep emergency kit updated</p>
                    <p>Know your evacuation routes</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
