"use client"
import type React from "react"
import { useState } from "react"
import { Sidebar, SidebarBody, SidebarLink } from "@/components/ui/sidebar"
import { AlertTriangle, Map, Phone, MapPin, BookOpen, User, Home } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function ResQLinkSidebar({ children }: { children: React.ReactNode }) {
  const links = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: <Home className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />,
    },
    {
      label: "Emergency Alerts",
      href: "/alerts",
      icon: <AlertTriangle className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />,
    },
    {
      label: "Evacuation Routes",
      href: "/evacuation",
      icon: <Map className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />,
    },
    {
      label: "SOS Emergency",
      href: "/sos",
      icon: <Phone className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />,
    },
    {
      label: "Safety Map",
      href: "/safety-map",
      icon: <MapPin className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />,
    },
    {
      label: "Resources",
      href: "/resources",
      icon: <BookOpen className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />,
    },
    {
      label: "Profile",
      href: "/profile",
      icon: <User className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />,
    },
  ]
  const [open, setOpen] = useState(true)
  return (
    <div className={cn("mx-auto flex w-full flex-1 flex-col bg-gray-50 md:flex-row dark:bg-neutral-900", "h-screen")}>
      <Sidebar open={open} setOpen={setOpen} animate={false}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
            <Logo />
            <div className="mt-8 flex flex-col gap-2">
              {links.map((link, idx) => (
                <SidebarLink key={idx} link={link} />
              ))}
            </div>
          </div>
        </SidebarBody>
      </Sidebar>
      <div className="flex flex-1 min-h-0">
        <div className="flex h-full w-full flex-1 flex-col rounded-tl-2xl border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900 overflow-y-auto">
          <div className="p-4 md:p-6">{children}</div>
        </div>
      </div>
    </div>
  )
}

export const Logo = () => {
  return (
    <a href="/" className="relative z-20 flex items-center space-x-2 py-1 text-sm font-normal text-black">
      <div className="h-5 w-6 shrink-0 rounded-tl-lg rounded-tr-sm rounded-br-lg rounded-bl-sm bg-cyan-600 dark:bg-cyan-400" />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-medium whitespace-pre text-black dark:text-white"
      >
        ResQLink
      </motion.span>
    </a>
  )
}

export const LogoIcon = () => {
  return (
    <a href="/" className="relative z-20 flex items-center space-x-2 py-1 text-sm font-normal text-black">
      <div className="h-5 w-6 shrink-0 rounded-tl-lg rounded-tr-sm rounded-br-lg rounded-bl-sm bg-cyan-600 dark:bg-cyan-400" />
    </a>
  )
}
