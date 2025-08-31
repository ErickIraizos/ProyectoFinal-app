"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Volume2, Settings, Book, BookOpen, Star } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { BottomNavigation } from "@/components/bottom-navigation"

interface DictionaryEntry {
  word: string
  phonetic?: string
  meanings: Array<{
    partOfSpeech: string
    definitions: Array<{
      definition: string
      example?: string
      synonyms?: string[]
    }>
  }>
  sourceUrls?: string[]
}

interface Language {
  code: string
  name: string
}

const languages: Language[] = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "it", name: "Italiano" },
  { code: "pt", name: "Português" },
]

export default function DictionaryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLang, setSelectedLang] = useState("en")
  const [isLoading, setIsLoading] = useState(false)
  const [dictionaryData, setDictionaryData] = useState<DictionaryEntry | null>(null)
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("dictionaryFavorites")
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  const { toast } = useToast()

  const searchDictionary = async () => {
    if (!searchTerm.trim()) return

    setIsLoading(true)
    setDictionaryData(null)

    try {
      let searchResult: DictionaryEntry | null = null

      // Usar Free Dictionary API para inglés
      if (selectedLang === "en") {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchTerm.toLowerCase()}`)

        if (response.ok) {
          const data = await response.json()
          if (data && data.length > 0) {
            searchResult = data[0]
            setDictionaryData(data[0])
          } else {
            throw new Error("No se encontró la palabra")
          }
        } else {
          throw new Error("Palabra no encontrada")
        }
      } else {
        // Para otros idiomas, usar una simulación con datos básicos
        const mockData: DictionaryEntry = {
          word: searchTerm,
          phonetic: `/${searchTerm}/`,
          meanings: [
            {
              partOfSpeech: "sustantivo",
              definitions: [
                {
                  definition: `Definición de "${searchTerm}" en ${languages.find((l) => l.code === selectedLang)?.name}`,
                  example: `Ejemplo de uso de "${searchTerm}" en una oración.`,
                  synonyms: ["sinónimo1", "sinónimo2"],
                },
              ],
            },
          ],
        }
        searchResult = mockData
        setDictionaryData(mockData)
      }

      if (searchResult) {
        const searchEntry = {
          id: Date.now().toString(),
          word: searchTerm,
          language: selectedLang,
          result: searchResult,
          timestamp: new Date().toISOString(),
        }

        const existingHistory = JSON.parse(localStorage.getItem("dictionaryHistory") || "[]")
        const updatedHistory = [searchEntry, ...existingHistory].slice(0, 100) // Mantener solo las últimas 100
        localStorage.setItem("dictionaryHistory", JSON.stringify(updatedHistory))
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo encontrar la palabra en el diccionario.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const speakWord = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = selectedLang === "es" ? "es-ES" : selectedLang === "en" ? "en-US" : selectedLang
      speechSynthesis.speak(utterance)
    }
  }

  const toggleFavorite = (word: string) => {
    const newFavorites = favorites.includes(word) ? favorites.filter((fav) => fav !== word) : [...favorites, word]

    setFavorites(newFavorites)
    localStorage.setItem("dictionaryFavorites", JSON.stringify(newFavorites))

    toast({
      title: favorites.includes(word) ? "Eliminado de favoritos" : "Agregado a favoritos",
      description: `"${word}" ${favorites.includes(word) ? "se eliminó de" : "se agregó a"} tus favoritos.`,
    })
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 shadow-lg">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-2 rounded-lg">
              <Book className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Diccionario</h1>
              <p className="text-xs opacity-90">Definiciones y significados</p>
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
          <Select value={selectedLang} onValueChange={setSelectedLang}>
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

        {/* Search */}
        <div className="flex gap-2 mb-4">
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar palabra..."
            onKeyPress={(e) => e.key === "Enter" && searchDictionary()}
            className="flex-1"
          />
          <Button onClick={searchDictionary} disabled={!searchTerm.trim() || isLoading} size="sm" className="px-4">
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 p-4 max-w-md mx-auto w-full overflow-y-auto">
        {isLoading && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Buscando en el diccionario...</p>
          </div>
        )}

        {!isLoading && !dictionaryData && (
          <div className="text-center text-muted-foreground py-8">
            <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Busca una palabra para ver su definición</p>
            <p className="text-sm mt-2">Diccionario completo disponible para inglés</p>
          </div>
        )}

        {dictionaryData && (
          <div className="space-y-4">
            {/* Word Header */}
            <Card className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-2xl font-bold">{dictionaryData.word}</h2>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(dictionaryData.word)}
                      className="p-1"
                    >
                      <Star
                        className={`w-4 h-4 ${favorites.includes(dictionaryData.word) ? "fill-yellow-400 text-yellow-400" : ""}`}
                      />
                    </Button>
                  </div>
                  {dictionaryData.phonetic && (
                    <p className="text-muted-foreground text-sm mb-2">{dictionaryData.phonetic}</p>
                  )}
                </div>
                <Button variant="ghost" size="sm" onClick={() => speakWord(dictionaryData.word)} className="p-2">
                  <Volume2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            {/* Meanings */}
            {dictionaryData.meanings.map((meaning, meaningIndex) => (
              <Card key={meaningIndex} className="p-4">
                <div className="mb-3">
                  <span className="inline-block bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium">
                    {meaning.partOfSpeech}
                  </span>
                </div>

                <div className="space-y-3">
                  {meaning.definitions.map((definition, defIndex) => (
                    <div key={defIndex} className="border-l-2 border-muted pl-4">
                      <p className="text-foreground mb-2">{definition.definition}</p>

                      {definition.example && (
                        <p className="text-muted-foreground text-sm italic mb-2">Ejemplo: "{definition.example}"</p>
                      )}

                      {definition.synonyms && definition.synonyms.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          <span className="text-xs text-muted-foreground">Sinónimos:</span>
                          {definition.synonyms.slice(0, 3).map((synonym, synIndex) => (
                            <span
                              key={synIndex}
                              className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs cursor-pointer hover:bg-muted/80"
                              onClick={() => {
                                setSearchTerm(synonym)
                                searchDictionary()
                              }}
                            >
                              {synonym}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            ))}

            {/* Favorites Section */}
            {favorites.length > 0 && (
              <Card className="p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  Palabras favoritas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {favorites.slice(0, 10).map((favorite, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSearchTerm(favorite)
                        searchDictionary()
                      }}
                      className="text-xs"
                    >
                      {favorite}
                    </Button>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
}
