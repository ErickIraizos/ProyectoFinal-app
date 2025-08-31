"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Heart, Copy, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { BottomNavigation } from "@/components/bottom-navigation"
import Link from "next/link"

interface FavoriteItem {
  id: string
  sourceText: string
  translatedText: string
  sourceLang: string
  targetLang: string
  timestamp: string
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([])
  const { toast } = useToast()

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedFavorites = JSON.parse(localStorage.getItem("translationFavorites") || "[]")
      setFavorites(savedFavorites)
    }
  }, [])

  const removeFromFavorites = (id: string) => {
    const newFavorites = favorites.filter((item) => item.id !== id)
    setFavorites(newFavorites)
    if (typeof window !== "undefined") {
      localStorage.setItem("translationFavorites", JSON.stringify(newFavorites))
    }
    toast({
      title: "Eliminado de favoritos",
      description: "La traducción se eliminó de tus favoritos.",
    })
  }

  const clearAllFavorites = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("translationFavorites")
      setFavorites([])
      toast({
        title: "Favoritos borrados",
        description: "Se eliminaron todos los favoritos.",
      })
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: "Copiado",
        description: "Texto copiado al portapapeles.",
      })
    })
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 shadow-lg">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-primary-foreground p-1">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-lg font-bold">Favoritos</h1>
          </div>
          {favorites.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAllFavorites} className="text-primary-foreground">
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 max-w-md mx-auto w-full">
        {favorites.length === 0 ? (
          <div className="text-center text-muted-foreground mt-20">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-medium mb-2">Sin favoritos</h2>
            <p className="text-sm">Tus traducciones favoritas aparecerán aquí</p>
          </div>
        ) : (
          <div className="space-y-3">
            {favorites.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="w-4 h-4 text-red-500 fill-current" />
                      <span className="text-xs text-muted-foreground">{formatDate(item.timestamp)}</span>
                    </div>

                    <div className="text-sm mb-2">
                      <span className="font-medium">{item.sourceText}</span>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">{item.translatedText}</div>
                    <div className="text-xs text-muted-foreground">
                      {item.sourceLang.toUpperCase()} → {item.targetLang.toUpperCase()}
                    </div>
                  </div>

                  <div className="flex gap-1 ml-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(item.translatedText)}
                      className="p-1"
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromFavorites(item.id)}
                      className="p-1 text-red-500 hover:text-red-600"
                    >
                      <Heart className="w-3 h-3 fill-current" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
}
