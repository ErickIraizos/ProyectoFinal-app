"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { Settings, User, Edit, Save, X, Trophy, Calendar, Globe, Star } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { BottomNavigation } from "@/components/bottom-navigation"

interface UserProfile {
  name: string
  email: string
  preferredLanguage: string
  joinDate: string
  translationsCount: number
  wordsTranslated: number
  favoriteWords: string[]
  achievements: string[]
}

interface UserStats {
  dailyTranslations: number
  weeklyTranslations: number
  monthlyTranslations: number
  totalWords: number
  languagesUsed: number
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState<UserProfile>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("userProfile")
      return saved
        ? JSON.parse(saved)
        : {
            name: "Usuario",
            email: "usuario@ejemplo.com",
            preferredLanguage: "es",
            joinDate: new Date().toISOString().split("T")[0],
            translationsCount: 0,
            wordsTranslated: 0,
            favoriteWords: [],
            achievements: [],
          }
    }
    return {
      name: "Usuario",
      email: "usuario@ejemplo.com",
      preferredLanguage: "es",
      joinDate: new Date().toISOString().split("T")[0],
      translationsCount: 0,
      wordsTranslated: 0,
      favoriteWords: [],
      achievements: [],
    }
  })

  const [editedProfile, setEditedProfile] = useState(profile)
  const [stats, setStats] = useState<UserStats>({
    dailyTranslations: 0,
    weeklyTranslations: 0,
    monthlyTranslations: 0,
    totalWords: 0,
    languagesUsed: 5,
  })

  const [wordsRemaining, setWordsRemaining] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("wordsRemaining")
      return saved ? Number.parseInt(saved) : 1000
    }
    return 1000
  })

  const { toast } = useToast()

  useEffect(() => {
    // Cargar estadísticas desde localStorage
    if (typeof window !== "undefined") {
      const savedStats = localStorage.getItem("userStats")
      if (savedStats) {
        setStats(JSON.parse(savedStats))
      }

      // Calcular estadísticas basadas en el uso
      const translationsToday = localStorage.getItem("translationsToday") || "0"
      const translationsWeek = localStorage.getItem("translationsWeek") || "0"
      const translationsMonth = localStorage.getItem("translationsMonth") || "0"

      setStats((prev) => ({
        ...prev,
        dailyTranslations: Number.parseInt(translationsToday),
        weeklyTranslations: Number.parseInt(translationsWeek),
        monthlyTranslations: Number.parseInt(translationsMonth),
        totalWords: 1000 - wordsRemaining,
      }))
    }
  }, [wordsRemaining])

  const saveProfile = () => {
    setProfile(editedProfile)
    localStorage.setItem("userProfile", JSON.stringify(editedProfile))
    setIsEditing(false)
    toast({
      title: "Perfil actualizado",
      description: "Tus cambios se han guardado correctamente.",
    })
  }

  const cancelEdit = () => {
    setEditedProfile(profile)
    setIsEditing(false)
  }

  const achievements = [
    {
      id: "first_translation",
      name: "Primera traducción",
      description: "Completaste tu primera traducción",
      unlocked: stats.totalWords > 0,
    },
    {
      id: "word_master",
      name: "Maestro de palabras",
      description: "Tradujiste más de 100 palabras",
      unlocked: stats.totalWords >= 100,
    },
    {
      id: "polyglot",
      name: "Políglota",
      description: "Usaste 5 idiomas diferentes",
      unlocked: stats.languagesUsed >= 5,
    },
    {
      id: "daily_user",
      name: "Usuario diario",
      description: "Usaste la app por 7 días consecutivos",
      unlocked: stats.weeklyTranslations >= 7,
    },
  ]

  const usagePercentage = Math.round(((1000 - wordsRemaining) / 1000) * 100)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 shadow-lg">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-2 rounded-lg">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Perfil</h1>
              <p className="text-xs opacity-90">Tu información personal</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
            className="text-primary-foreground"
          >
            {isEditing ? <X className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
          </Button>
        </div>
      </header>

      {/* Profile Content */}
      <div className="flex-1 p-4 max-w-md mx-auto w-full overflow-y-auto space-y-4">
        {/* Profile Info */}
        <Card className="p-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-2">
                  <Input
                    value={editedProfile.name}
                    onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                    placeholder="Nombre"
                  />
                  <Input
                    value={editedProfile.email}
                    onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                    placeholder="Email"
                    type="email"
                  />
                </div>
              ) : (
                <div>
                  <h2 className="text-xl font-bold">{profile.name}</h2>
                  <p className="text-muted-foreground">{profile.email}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Calendar className="w-3 h-3" />
                    <span className="text-xs text-muted-foreground">
                      Miembro desde {new Date(profile.joinDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="flex gap-2">
              <Button onClick={saveProfile} size="sm" className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                Guardar
              </Button>
              <Button onClick={cancelEdit} variant="outline" size="sm" className="flex-1 bg-transparent">
                Cancelar
              </Button>
            </div>
          )}
        </Card>

        {/* Usage Stats */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Estadísticas de uso
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Palabras utilizadas hoy</span>
                <span>{1000 - wordsRemaining}/1000</span>
              </div>
              <Progress value={usagePercentage} className="h-2" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary">{stats.totalWords}</div>
                <div className="text-xs text-muted-foreground">Palabras traducidas</div>
              </div>
              <div className="text-center p-3 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary">{stats.languagesUsed}</div>
                <div className="text-xs text-muted-foreground">Idiomas usados</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Traducciones hoy:</span>
                <span className="font-medium">{stats.dailyTranslations}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Esta semana:</span>
                <span className="font-medium">{stats.weeklyTranslations}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Este mes:</span>
                <span className="font-medium">{stats.monthlyTranslations}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Achievements */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            Logros
          </h3>

          <div className="space-y-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`flex items-center gap-3 p-3 rounded-lg border ${
                  achievement.unlocked
                    ? "bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800"
                    : "bg-muted border-muted"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    achievement.unlocked ? "bg-green-500 text-white" : "bg-muted-foreground/20"
                  }`}
                >
                  <Trophy className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div
                    className={`font-medium text-sm ${achievement.unlocked ? "text-green-700 dark:text-green-300" : "text-muted-foreground"}`}
                  >
                    {achievement.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{achievement.description}</div>
                </div>
                {achievement.unlocked && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
              </div>
            ))}
          </div>
        </Card>

        {/* Settings */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Configuración
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium">Notificaciones push</Label>
                <p className="text-xs text-muted-foreground">Recibir notificaciones de traducciones</p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium">Modo offline</Label>
                <p className="text-xs text-muted-foreground">Guardar traducciones para uso sin conexión</p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium">Auto-reproducir audio</Label>
                <p className="text-xs text-muted-foreground">Reproducir automáticamente las traducciones</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        {/* Reset Data */}
        <Card className="p-4">
          <h3 className="font-semibold mb-2 text-destructive">Zona de peligro</h3>
          <p className="text-sm text-muted-foreground mb-4">Estas acciones no se pueden deshacer.</p>
          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              className="w-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
              onClick={() => {
                localStorage.removeItem("wordsRemaining")
                setWordsRemaining(1000)
                toast({
                  title: "Contador reiniciado",
                  description: "El contador de palabras se ha reiniciado a 1000.",
                })
              }}
            >
              Reiniciar contador de palabras
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
              onClick={() => {
                localStorage.clear()
                toast({
                  title: "Datos eliminados",
                  description: "Todos los datos de la aplicación han sido eliminados.",
                })
                window.location.reload()
              }}
            >
              Eliminar todos los datos
            </Button>
          </div>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
}
