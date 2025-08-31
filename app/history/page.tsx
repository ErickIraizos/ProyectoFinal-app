"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Trash2, Copy, History } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { BottomNavigation } from "@/components/bottom-navigation"
import Link from "next/link"

interface TranslationHistoryItem {
  id: string
  sourceText: string
  translatedText: string
  sourceLang: string
  targetLang: string
  timestamp: string
}

interface DictionaryHistoryItem {
  id: string
  word: string
  language: string
  result: any
  timestamp: string
}

interface ConversationHistoryItem {
  id: string
  userMessage: {
    text: string
    translation: string
  }
  botMessage: {
    text: string
    translation: string
  }
  sourceLang: string
  targetLang: string
  timestamp: string
}

type HistoryItem = TranslationHistoryItem | DictionaryHistoryItem | ConversationHistoryItem

type HistorySection = "translations" | "dictionary" | "conversations"

export default function HistoryPage() {
  const [activeSection, setActiveSection] = useState<HistorySection>("translations")
  const [translationHistory, setTranslationHistory] = useState<TranslationHistoryItem[]>([])
  const [dictionaryHistory, setDictionaryHistory] = useState<DictionaryHistoryItem[]>([])
  const [conversationHistory, setConversationHistory] = useState<ConversationHistoryItem[]>([])
  const { toast } = useToast()

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTranslations = JSON.parse(localStorage.getItem("translationHistory") || "[]")
      const savedDictionary = JSON.parse(localStorage.getItem("dictionaryHistory") || "[]")
      const savedConversations = JSON.parse(localStorage.getItem("conversationHistory") || "[]")

      setTranslationHistory(savedTranslations)
      setDictionaryHistory(savedDictionary)
      setConversationHistory(savedConversations)
    }
  }, [])

  const getCurrentHistory = () => {
    switch (activeSection) {
      case "translations":
        return translationHistory
      case "dictionary":
        return dictionaryHistory
      case "conversations":
        return conversationHistory
      default:
        return []
    }
  }

  const getStorageKey = () => {
    switch (activeSection) {
      case "translations":
        return "translationHistory"
      case "dictionary":
        return "dictionaryHistory"
      case "conversations":
        return "conversationHistory"
      default:
        return "translationHistory"
    }
  }

  const setCurrentHistory = (newHistory: HistoryItem[]) => {
    switch (activeSection) {
      case "translations":
        setTranslationHistory(newHistory as TranslationHistoryItem[])
        break
      case "dictionary":
        setDictionaryHistory(newHistory as DictionaryHistoryItem[])
        break
      case "conversations":
        setConversationHistory(newHistory as ConversationHistoryItem[])
        break
    }
  }

  const clearHistory = () => {
    if (typeof window !== "undefined") {
      const storageKey = getStorageKey()
      localStorage.removeItem(storageKey)
      setCurrentHistory([])

      const sectionNames = {
        translations: "traducciones",
        dictionary: "búsquedas del diccionario",
        conversations: "conversaciones",
      }

      toast({
        title: "Historial borrado",
        description: `Se eliminó todo el historial de ${sectionNames[activeSection]}.`,
      })
    }
  }

  const deleteItem = (index: number) => {
    const currentHistory = getCurrentHistory()
    const newHistory = currentHistory.filter((_, i) => i !== index)
    setCurrentHistory(newHistory)

    if (typeof window !== "undefined") {
      localStorage.setItem(getStorageKey(), JSON.stringify(newHistory))
    }

    toast({
      title: "Elemento eliminado",
      description: "Se eliminó el elemento del historial.",
    })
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

  const currentHistory = getCurrentHistory()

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
            <h1 className="text-lg font-bold">Historial</h1>
          </div>
          {currentHistory.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearHistory} className="text-primary-foreground">
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </header>

      <div className="bg-background border-b">
        <div className="max-w-md mx-auto">
          <div className="flex">
            <button
              onClick={() => setActiveSection("translations")}
              className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
                activeSection === "translations"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Traducciones
            </button>
            <button
              onClick={() => setActiveSection("dictionary")}
              className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
                activeSection === "dictionary"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Diccionario
            </button>
            <button
              onClick={() => setActiveSection("conversations")}
              className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
                activeSection === "conversations"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Conversaciones
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 max-w-md mx-auto w-full">
        {currentHistory.length === 0 ? (
          <div className="text-center text-muted-foreground mt-20">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <History className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-medium mb-2">Sin historial</h2>
            <p className="text-sm">
              {activeSection === "translations" && "Tus traducciones aparecerán aquí"}
              {activeSection === "dictionary" && "Tus búsquedas del diccionario aparecerán aquí"}
              {activeSection === "conversations" && "Tus conversaciones aparecerán aquí"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {currentHistory.map((item, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {item.type === "translation"
                          ? "Traducción"
                          : item.type === "conversation"
                            ? "Conversación"
                            : "Diccionario"}
                      </span>
                      <span className="text-xs text-muted-foreground">{formatDate(item.timestamp)}</span>
                    </div>

                    {activeSection === "translations" && (
                      <>
                        <div className="text-sm mb-2">
                          <span className="font-medium">{item.sourceText}</span>
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">{item.translatedText}</div>
                        <div className="text-xs text-muted-foreground">
                          {item.sourceLang?.toUpperCase()} → {item.targetLang?.toUpperCase()}
                        </div>
                      </>
                    )}

                    {activeSection === "dictionary" && (
                      <>
                        <div className="text-sm mb-2">
                          <span className="font-medium">{item.word}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {item.result?.meanings?.[0]?.definitions?.[0]?.definition || "Definición no disponible"}
                        </div>
                        <div className="text-xs text-muted-foreground">Idioma: {item.language?.toUpperCase()}</div>
                      </>
                    )}

                    {activeSection === "conversations" && (
                      <>
                        <div className="text-sm mb-2">
                          <span className="font-medium">Tú: {item.userMessage?.text}</span>
                        </div>
                        <div className="text-sm text-muted-foreground mb-1">Bot: {item.botMessage?.text}</div>
                        <div className="text-xs text-muted-foreground">
                          {item.sourceLang?.toUpperCase()} ↔ {item.targetLang?.toUpperCase()}
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex gap-1 ml-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        let textToCopy = ""
                        if (activeSection === "translations") {
                          textToCopy = `${item.sourceText}\n${item.translatedText}`
                        } else if (activeSection === "dictionary") {
                          textToCopy = `${item.word}: ${item.result?.meanings?.[0]?.definitions?.[0]?.definition || "Definición no disponible"}`
                        } else if (activeSection === "conversations") {
                          textToCopy = `Tú: ${item.userMessage?.text}\nBot: ${item.botMessage?.text}`
                        }
                        copyToClipboard(textToCopy)
                      }}
                      className="p-1"
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteItem(index)}
                      className="p-1 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-3 h-3" />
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
