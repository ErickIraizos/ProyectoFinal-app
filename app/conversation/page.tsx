"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowUpDown, Mic, Send, Volume2, Settings, MessageCircle, Bot } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { BottomNavigation } from "@/components/bottom-navigation"

interface Message {
  id: string
  text: string
  isUser: boolean
  translation?: string
  timestamp: Date
}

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

enum ConversationState {
  INITIAL = "initial",
  WAITING_FOR_LANGUAGE = "waiting_for_language",
  WAITING_FOR_TEXT = "waiting_for_text",
}

export default function ConversationPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sourceLang, setSourceLang] = useState("es")
  const [targetLang, setTargetLang] = useState("en")
  const [conversationState, setConversationState] = useState<ConversationState>(ConversationState.INITIAL)
  const [tempTargetLanguage, setTempTargetLanguage] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const translateText = async (text: string, from: string, to: string): Promise<string> => {
    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`,
      )
      const data = await response.json()
      return data.responseStatus === 200 ? data.responseData.translatedText : text
    } catch (error) {
      return text
    }
  }

  const detectLanguage = (text: string): string | null => {
    const languageMap: { [key: string]: string } = {
      inglés: "en",
      english: "en",
      francés: "fr",
      frances: "fr",
      français: "fr",
      french: "fr",
      alemán: "de",
      aleman: "de",
      deutsch: "de",
      german: "de",
      italiano: "it",
      italian: "it",
      portugués: "pt",
      portugues: "pt",
      português: "pt",
      portuguese: "pt",
      ruso: "ru",
      russian: "ru",
      русский: "ru",
      japonés: "ja",
      japones: "ja",
      japanese: "ja",
      日本語: "ja",
      coreano: "ko",
      korean: "ko",
      한국어: "ko",
      chino: "zh",
      chinese: "zh",
      中文: "zh",
      español: "es",
      spanish: "es",
    }

    const lowerText = text.toLowerCase()
    for (const [key, code] of Object.entries(languageMap)) {
      if (lowerText.includes(key)) {
        return code
      }
    }
    return null
  }

  const generateBotResponse = async (userMessage: string): Promise<string> => {
    switch (conversationState) {
      case ConversationState.INITIAL:
        setConversationState(ConversationState.WAITING_FOR_LANGUAGE)
        return "¿En qué idioma quieres que traduzca tu texto?"

      case ConversationState.WAITING_FOR_LANGUAGE:
        const detectedLang = detectLanguage(userMessage)
        if (detectedLang) {
          const langName = languages.find((l) => l.code === detectedLang)?.name || userMessage
          setTempTargetLanguage(detectedLang)
          setConversationState(ConversationState.WAITING_FOR_TEXT)
          return `Entendido, traduciré tu texto al ${langName}. Dámelo.`
        } else {
          return "No pude identificar el idioma. Por favor, dime a qué idioma quieres que traduzca (por ejemplo: inglés, francés, alemán, etc.)"
        }

      case ConversationState.WAITING_FOR_TEXT:
        if (tempTargetLanguage) {
          const translatedText = await translateText(userMessage, sourceLang, tempTargetLanguage)
          setConversationState(ConversationState.INITIAL)
          setTempTargetLanguage("")
          return `Traducción: ${translatedText}`
        }
        return "Hubo un error. Empecemos de nuevo."

      default:
        setConversationState(ConversationState.INITIAL)
        return "¿En qué idioma quieres que traduzca tu texto?"
    }
  }

  const sendMessage = async () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputText("")
    setIsLoading(true)

    try {
      const botResponseText = await generateBotResponse(inputText)

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        isUser: false,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])

      if (conversationState === ConversationState.WAITING_FOR_TEXT && tempTargetLanguage) {
        const conversationEntry = {
          id: Date.now().toString(),
          userMessage: {
            text: inputText,
            translation: botResponseText,
          },
          botMessage: {
            text: botResponseText,
            translation: "",
          },
          sourceLang,
          targetLang: tempTargetLanguage,
          timestamp: new Date().toISOString(),
        }

        const existingHistory = JSON.parse(localStorage.getItem("conversationHistory") || "[]")
        const updatedHistory = [conversationEntry, ...existingHistory].slice(0, 100)
        localStorage.setItem("conversationHistory", JSON.stringify(updatedHistory))
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const speakText = (text: string, lang: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang === "es" ? "es-ES" : lang === "en" ? "en-US" : lang
      speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 shadow-lg">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-2 rounded-lg">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Conversación</h1>
              <p className="text-xs opacity-90">Chatbot Traductor</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-primary-foreground">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Language Selection */}
      <div className="p-4 max-w-md mx-auto w-full">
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

          <Button variant="outline" size="sm" className="p-2 bg-transparent">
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
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 max-w-md mx-auto w-full overflow-y-auto">
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground py-8">
              <Bot className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>¡Hola! Soy tu asistente de traducción.</p>
              <p className="text-sm">Escribe cualquier mensaje para comenzar.</p>
            </div>
          )}

          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}>
              <Card className={`max-w-[80%] p-3 ${message.isUser ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                <div className="flex items-start gap-2">
                  {!message.isUser && <Bot className="w-4 h-4 mt-1 flex-shrink-0" />}
                  <div className="flex-1">
                    <p className="text-sm">{message.text}</p>
                    {message.translation && <p className="text-xs opacity-75 mt-1 italic">{message.translation}</p>}
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => speakText(message.text, message.isUser ? sourceLang : targetLang)}
                        className="p-1 h-auto"
                      >
                        <Volume2 className="w-3 h-3" />
                      </Button>
                      <span className="text-xs opacity-50">
                        {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <Card className="bg-muted p-3">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4" />
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-current rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-current rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t max-w-md mx-auto w-full">
        <div className="flex gap-2">
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Escribe tu mensaje..."
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1"
          />
          <Button variant="ghost" size="sm" className="p-2">
            <Mic className="w-4 h-4" />
          </Button>
          <Button onClick={sendMessage} disabled={!inputText.trim() || isLoading} size="sm" className="p-2">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
}
