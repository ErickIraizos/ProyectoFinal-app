"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, MessageCircle, Book, User } from "lucide-react"

export function BottomNavigation() {
  const pathname = usePathname()

  const navItems = [
    {
      href: "/",
      icon: ArrowUpDown,
      label: "Traducir",
      isActive: pathname === "/",
    },
    {
      href: "/conversation",
      icon: MessageCircle,
      label: "Conversación",
      isActive: pathname === "/conversation",
    },
    {
      href: "/dictionary",
      icon: Book,
      label: "Diccionario",
      isActive: pathname === "/dictionary",
    },
    {
      href: "/profile",
      icon: User,
      label: "Perfil",
      isActive: pathname === "/profile",
    },
  ]

  return (
    <nav className="border-t bg-card p-2">
      <div className="flex justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={item.isActive ? "default" : "ghost"}
                size="sm"
                className="flex flex-col items-center gap-1 h-auto py-2"
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </Button>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
