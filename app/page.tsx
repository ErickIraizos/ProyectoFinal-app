"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ArrowUpDown, Mic, Volume2, Copy, Settings, X, Wifi, History, Heart } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { BottomNavigation } from "@/components/bottom-navigation"
import Link from "next/link"

interface Language {
  code: string
  name: string
}

const languages: Language[] = [
  { code: "es", name: "Español" },
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "it", name: "Italiano" },
  { code: "pt", name: "Português" },
  { code: "ru", name: "Русский" },
  { code: "ja", name: "日本語" },
  { code: "ko", name: "한국어" },
  { code: "zh", name: "中文" },
]

export default function TranslatorApp() {
  const [sourceText, setSourceText] = useState("")
  const [translatedText, setTranslatedText] = useState("")
  const [sourceLang, setSourceLang] = useState("es")
  const [targetLang, setTargetLang] = useState("en")
  const [isTranslating, setIsTranslating] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("darkMode")
      return saved ? JSON.parse(saved) : false
    }
    return false
  })
  const [autoDetect, setAutoDetect] = useState(true)
  const [notifications, setNotifications] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("notifications")
      return saved ? JSON.parse(saved) : false
    }
    return false
  })
  const [wordsRemaining, setWordsRemaining] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("wordsRemaining")
      return saved ? Number.parseInt(saved) : 1000
    }
    return 1000
  })
  const [showApiIndicator, setShowApiIndicator] = useState(false)

  const { toast } = useToast()
  const timeoutRef = useRef<NodeJS.Timeout>()
  const recognitionRef = useRef<any>()

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("wordsRemaining", wordsRemaining.toString())
    }
  }, [wordsRemaining])

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("darkMode", JSON.stringify(darkMode))
      if (darkMode) {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    }
  }, [darkMode])

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("notifications", JSON.stringify(notifications))
    }
  }, [notifications])

  useEffect(() => {
    if (sourceText.trim()) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => {
        translateText()
      }, 1000)
    } else {
      setTranslatedText("")
      setShowApiIndicator(false)
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [sourceText, sourceLang, targetLang])

  const translateText = async () => {
    if (!sourceText.trim()) return

    const wordCount = sourceText.trim().split(/\s+/).length
    if (wordsRemaining < wordCount) {
      toast({
        title: "Límite alcanzado",
        description: "No tienes suficientes palabras restantes para esta traducción.",
        variant: "destructive",
      })
      return
    }

    setIsTranslating(true)
    setShowApiIndicator(false)

    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(sourceText)}&langpair=${sourceLang}|${targetLang}`,
      )
      const data = await response.json()

      if (data.responseStatus === 200) {
        const translatedResult = data.responseData.translatedText
        setTranslatedText(translatedResult)
        setWordsRemaining((prev) => Math.max(0, prev - wordCount))
        setShowApiIndicator(true)
        showNotification("Traducción completada", `"${sourceText}" se tradujo exitosamente`)

        setTimeout(() => {
          speakText(translatedResult, targetLang)
        }, 500)

        saveToHistory({
          type: "translation",
          sourceText,
          translatedText: translatedResult,
          sourceLang,
          targetLang,
          timestamp: new Date().toISOString(),
        })
      } else {
        throw new Error("Error en la traducción")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo traducir el texto. Inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsTranslating(false)
    }
  }

  const swapLanguages = () => {
    const tempLang = sourceLang
    const tempText = sourceText
    setSourceLang(targetLang)
    setTargetLang(tempLang)
    setSourceText(translatedText)
    setTranslatedText(tempText)
  }

  const startListening = () => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = sourceLang === "es" ? "es-ES" : sourceLang === "en" ? "en-US" : sourceLang

      recognitionRef.current.onstart = () => {
        setIsListening(true)
      }

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setSourceText(transcript)
      }

      recognitionRef.current.onerror = () => {
        toast({
          title: "Error",
          description: "No se pudo acceder al micrófono.",
          variant: "destructive",
        })
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current.start()
    } else {
      toast({
        title: "No compatible",
        description: "Tu navegador no soporta reconocimiento de voz.",
        variant: "destructive",
      })
    }
  }

  const speakText = (text: string, lang: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang === "es" ? "es-ES" : lang === "en" ? "en-US" : lang
      speechSynthesis.speak(utterance)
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

  const showNotification = (title: string, body: string) => {
    if (notifications && "Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification(title, { body })
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then((permission) => {
          if (permission === "granted") {
            new Notification(title, { body })
          }
        })
      }
    }
  }

  const handleNotificationsChange = (enabled: boolean) => {
    setNotifications(enabled)
    if (enabled && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission()
    }
  }

  const saveToHistory = (item: any) => {
    if (typeof window !== "undefined") {
      const history = JSON.parse(localStorage.getItem("translationHistory") || "[]")
      history.unshift(item)
      // Mantener solo los últimos 100 elementos
      if (history.length > 100) {
        history.splice(100)
      }
      localStorage.setItem("translationHistory", JSON.stringify(history))
    }
  }

  const addToFavorites = () => {
    if (!sourceText.trim() || !translatedText.trim()) {
      toast({
        title: "Error",
        description: "Necesitas una traducción completa para agregar a favoritos.",
        variant: "destructive",
      })
      return
    }

    if (typeof window !== "undefined") {
      const favorites = JSON.parse(localStorage.getItem("translationFavorites") || "[]")
      const favoriteItem = {
        id: Date.now().toString(),
        sourceText,
        translatedText,
        sourceLang,
        targetLang,
        timestamp: new Date().toISOString(),
      }
      favorites.unshift(favoriteItem)
      localStorage.setItem("translationFavorites", JSON.stringify(favorites))

      toast({
        title: "Agregado a favoritos",
        description: "La traducción se guardó en tus favoritos.",
      })
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 shadow-lg">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-2 rounded-lg">
              <span className="text-sm font-bold">AB</span>
            </div>
            <div>
              <h1 className="text-lg font-bold">Traductor</h1>
              <p className="text-xs opacity-90">MyMemory</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs">MyMemory</p>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-xs">API Conectada</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-green-400">API Conectada</p>
              <p className="text-xs opacity-75">¡{wordsRemaining} palabras</p>
              <p className="text-xs opacity-75">restantes!</p>
            </div>
            <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-primary-foreground">
                  <Settings className="w-4 h-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-sm mx-auto">
                <DialogHeader>
                  <div className="flex items-center justify-between">
                    <DialogTitle>Configuración</DialogTitle>
                    <Button variant="ghost" size="sm" onClick={() => setIsSettingsOpen(false)} className="p-1">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Modo oscuro</span>
                    <Switch checked={darkMode} onCheckedChange={setDarkMode} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Auto-detección de idioma</span>
                    <Switch checked={autoDetect} onCheckedChange={setAutoDetect} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Notificaciones</span>
                    <Switch checked={notifications} onCheckedChange={handleNotificationsChange} />
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 max-w-md mx-auto w-full">
        {/* Language Selection */}
        <div className="flex items-center gap-2 mb-4">
          <Select value={sourceLang} onValueChange={setSourceLang}>
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  {lang.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm" onClick={swapLanguages} className="p-2 bg-transparent">
            <ArrowUpDown className="w-4 h-4" />
          </Button>

          <Select value={targetLang} onValueChange={setTargetLang}>
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  {lang.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Input Section */}
        <Card className="p-4 mb-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-medium text-muted-foreground">TEXTO A TRADUCIR</h2>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={swapLanguages} className="p-1">
                <ArrowUpDown className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={startListening} disabled={isListening} className="p-1">
                <Mic className={`w-4 h-4 ${isListening ? "text-red-500" : ""}`} />
              </Button>
              <Button variant="default" size="sm" className="px-3">
                <span className="text-xs font-bold">AB</span>
              </Button>
            </div>
          </div>
          <Textarea
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="Escribe o dicta el texto que quieres traducir..."
            className="min-h-[120px] border-0 p-0 resize-none focus-visible:ring-0"
          />
          <div className="text-right text-xs text-muted-foreground mt-2">{sourceText.length} caracteres</div>
        </Card>

        {/* Translation Section */}
        <Card className="p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-medium text-muted-foreground">TRADUCCIÓN</h2>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(translatedText)}
                disabled={!translatedText}
                className="p-1"
              >
                <Copy className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => speakText(translatedText, targetLang)}
                disabled={!translatedText}
                className="p-1"
              >
                <Volume2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={addToFavorites} disabled={!translatedText} className="p-1">
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="min-h-[120px] flex flex-col justify-center">
            {isTranslating ? (
              <div className="text-muted-foreground text-center">Traduciendo...</div>
            ) : translatedText ? (
              <div className="w-full">
                <div className="text-foreground mb-3">{translatedText}</div>
                {showApiIndicator && (
                  <div className="bg-green-100 text-green-700 px-3 py-2 rounded-lg flex items-center gap-2 text-sm">
                    <Wifi className="w-4 h-4" />
                    <span>Traducido con MyMemory API</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-muted-foreground">
                <ArrowUpDown className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>Escribe algo arriba para traducir</p>
              </div>
            )}
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <Link href="/history">
            <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
              <History className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-medium">Historial</span>
            </Button>
          </Link>
          <Link href="/favorites">
            <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
              <Heart className="w-6 h-6 text-red-500" />
              <span className="text-sm font-medium">Favoritos</span>
            </Button>
          </Link>
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
}
