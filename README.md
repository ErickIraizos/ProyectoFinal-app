# 🌍 Aplicación de Traducción Multiidioma

Una aplicación móvil completa para traducir entre múltiples idiomas, construida con React Native y Expo.

## ✨ Características

- 🌍 Traducción entre más de 100 idiomas
- 📱 Interfaz nativa para iOS y Android
- 🔄 Intercambio rápido de idiomas
- 💾 Historial de traducciones
- ⭐ Traducciones favoritas
- 📚 Diccionario integrado
- 🎨 Diseño moderno y intuitivo

## 🚀 Instalación y Configuración

### Prerrequisitos

- [Node.js](https://nodejs.org/) (versión 18 o superior)
- [npm](https://www.npmjs.com/) o [pnpm](https://pnpm.io/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/client) en tu dispositivo móvil

### Instalación

1. **Clona el repositorio:**
   ```bash
   git clone <tu-repositorio>
   cd translatorapp
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   # o
   pnpm install
   ```

3. **Instala Expo CLI globalmente (si no lo tienes):**
   ```bash
   npm install -g @expo/cli
   ```

### Ejecutar la Aplicación

1. **Inicia el servidor de desarrollo:**
   ```bash
   npm start
   # o
   pnpm start
   ```

2. **Escanea el código QR:**
   - Abre la aplicación **Expo Go** en tu dispositivo móvil
   - Escanea el código QR que aparece en la terminal o navegador
   - La aplicación se cargará automáticamente en tu dispositivo

### Comandos Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run android` - Abre en emulador Android
- `npm run ios` - Abre en simulador iOS
- `npm run web` - Abre en navegador web

## 📱 Uso de la Aplicación

### Pantalla Principal
- Acceso rápido a las funciones principales
- Acciones rápidas para traducción
- Traducciones recientes

### Traducción
- Selecciona idioma origen y destino
- Escribe o pega el texto a traducir
- Intercambia idiomas con un toque
- Guarda traducciones en favoritos

### Navegación
- **Inicio**: Pantalla principal con accesos rápidos
- **Traducir**: Funcionalidad principal de traducción
- **Diccionario**: Búsqueda de definiciones
- **Favoritos**: Traducciones guardadas
- **Historial**: Traducciones recientes
- **Perfil**: Configuración y preferencias

## 🛠️ Tecnologías Utilizadas

- **React Native** - Framework móvil multiplataforma
- **Expo** - Plataforma de desarrollo y herramientas
- **React Navigation** - Navegación entre pantallas
- **TypeScript** - Tipado estático para JavaScript
- **Expo Vector Icons** - Iconos nativos

## 📁 Estructura del Proyecto

```
translatorapp/
├── App.tsx                 # Componente principal
├── app.json               # Configuración de Expo
├── babel.config.js        # Configuración de Babel
├── metro.config.js        # Configuración de Metro
├── package.json           # Dependencias del proyecto
├── assets/                # Imágenes y recursos
│   ├── icon.png          # Icono de la aplicación
│   ├── splash.png        # Pantalla de inicio
│   ├── adaptive-icon.png # Icono adaptativo Android
│   └── favicon.png       # Favicon web
├── screens/               # Pantallas de la aplicación
│   ├── HomeScreen.tsx     # Pantalla principal
│   ├── TranslationScreen.tsx # Pantalla de traducción
│   ├── DictionaryScreen.tsx  # Pantalla del diccionario
│   ├── FavoritesScreen.tsx   # Pantalla de favoritos
│   ├── HistoryScreen.tsx     # Pantalla de historial
│   └── ProfileScreen.tsx     # Pantalla de perfil
└── README.md              # Este archivo
```

## 🔧 Configuración Adicional

### Personalización de Iconos
Reemplaza los archivos en la carpeta `assets/` con tus propios iconos:
- `icon.png`: 1024x1024 píxeles
- `splash.png`: 1242x2436 píxeles
- `adaptive-icon.png`: 1024x1024 píxeles
- `favicon.png`: 48x48 píxeles

### Configuración de Expo
Modifica `app.json` para personalizar:
- Nombre de la aplicación
- Identificador del paquete
- Versión
- Orientación de pantalla
- Colores del tema

## 📱 Compatibilidad

- **iOS**: 13.0 o superior
- **Android**: API 21 (Android 5.0) o superior
- **Web**: Navegadores modernos

## 🚀 Despliegue

### Build de Producción
```bash
# Para Android
expo build:android

# Para iOS
expo build:ios

# Para web
expo build:web
```

### Publicación en Stores
1. Configura tu cuenta de desarrollador
2. Ejecuta el build de producción
3. Sigue las guías de publicación de Apple/Google

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request


## 📋 Descripción del Proyecto

Esta aplicación de traducción ofrece una experiencia completa para la traducción de textos, conversaciones interactivas y búsquedas en diccionario. Construida con Next.js 14 y React 19, utiliza APIs externas para proporcionar traducciones precisas y definiciones de palabras.

## ✨ Funcionalidades Principales

### 🔤 Traductor Principal
- **Traducción automática** con debounce de 1 segundo
- **Reconocimiento de voz** para dictar texto
- **Síntesis de voz** que lee automáticamente las traducciones
- **Intercambio de idiomas** con un clic
- **Contador de palabras** (límite: 1000 palabras)
- **Guardado automático** en historial y favoritos

### 💬 Chatbot Conversacional
- **Conversación interactiva** para traducción paso a paso
- **Estados de conversación** (inicial → idioma → texto → traducción)
- **Detección automática** de idiomas mencionados
- **Historial completo** de conversaciones

### 📚 Diccionario Integrado
- **Búsqueda de definiciones** (completa para inglés)
- **Pronunciación de palabras** con síntesis de voz
- **Sistema de favoritos** para palabras
- **Datos simulados** para otros idiomas

### 📊 Gestión de Datos
- **Historial completo**: Traducciones, búsquedas y conversaciones
- **Favoritos**: Traducciones guardadas con opción de desmarcar
- **Perfil de usuario**: Información personal y estadísticas
- **Configuraciones**: Modo oscuro, notificaciones, auto-detección

## 🛠 Tecnologías Utilizadas

### Framework y Core
- **Next.js 14.2.25** - Framework React con App Router
- **React 19** - Biblioteca principal
- **TypeScript 5** - Tipado estático
- **Tailwind CSS 4.1.9** - Framework de estilos

### UI y Componentes
- **shadcn/ui** - Sistema de componentes moderno
- **Radix UI** - Primitivos de UI accesibles (22 paquetes)
- **Lucide React** - Iconografía consistente
- **Geist Font** - Tipografía moderna

### Funcionalidades Específicas
- **next-themes** - Modo oscuro/claro
- **react-hook-form + zod** - Manejo y validación de formularios
- **sonner** - Notificaciones toast
- **@vercel/analytics** - Analytics integrado

## 🌐 APIs Utilizadas

### 1. MyMemory Translation API
\`\`\`javascript
// Implementación en app/page.tsx y app/conversation/page.tsx
const response = await fetch(
  `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`
);
\`\`\`
- **Propósito**: Traducción principal de textos
- **Parámetros**: `q` (texto), `langpair` (idiomas origen|destino)
- **Límite**: Sin límite de requests

### 2. Free Dictionary API
\`\`\`javascript
// Implementación en app/dictionary/page.tsx
const response = await fetch(
  `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
);
\`\`\`
- **Propósito**: Definiciones de palabras en inglés
- **Características**: Definiciones, pronunciación, ejemplos
- **Limitación**: Solo inglés (otros idiomas simulados)

### 3. Web APIs del Navegador
- **Speech Recognition API**: Reconocimiento de voz
- **Speech Synthesis API**: Text-to-speech
- **Notification API**: Notificaciones del navegador
- **Clipboard API**: Copiar al portapapeles
- **LocalStorage API**: Persistencia local

## 💾 Sistema de Persistencia

Todos los datos se almacenan en **LocalStorage**:

\`\`\`javascript
// Claves utilizadas
- translationHistory: Historial de traducciones
- dictionaryHistory: Historial de búsquedas
- conversationHistory: Historial de conversaciones
- translationFavorites: Traducciones favoritas
- dictionaryFavorites: Palabras favoritas
- userProfile: Información del usuario
- wordsRemaining: Contador de palabras
- darkMode: Preferencia de tema
- notifications: Configuración de notificaciones
\`\`\`

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
\`\`\`bash
git clone <url-del-repositorio>
cd translatorapp
\`\`\`

2. **Instalar dependencias**
\`\`\`bash
npm install
# o
yarn install
\`\`\`

3. **Ejecutar en modo desarrollo**
\`\`\`bash
npm run dev
# o
yarn dev
\`\`\`

4. **Abrir en el navegador**
\`\`\`
http://localhost:3000
\`\`\`

### Scripts Disponibles

\`\`\`bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # Linting con ESLint
\`\`\`

## 📱 Estructura del Proyecto

\`\`\`
/
├── app/                          # App Router de Next.js
│   ├── page.tsx                  # Página principal (Traductor)
│   ├── conversation/page.tsx     # Chatbot traductor
│   ├── dictionary/page.tsx       # Diccionario multiidioma
│   ├── favorites/page.tsx        # Traducciones favoritas
│   ├── history/page.tsx          # Historial completo
│   ├── profile/page.tsx          # Perfil de usuario
│   ├── layout.tsx               # Layout principal
│   └── globals.css              # Estilos globales
├── components/                   # Componentes reutilizables
│   ├── ui/                      # Componentes UI (shadcn/ui)
│   └── bottom-navigation.tsx    # Navegación inferior
├── hooks/                       # Custom hooks
├── lib/                         # Utilidades
└── public/                      # Archivos estáticos
\`\`\`

## 🎨 Características de Diseño

- **Responsive Design**: Optimizado para móvil y desktop
- **Modo Oscuro**: Tema claro/oscuro automático
- **Accesibilidad**: Componentes accesibles con Radix UI
- **Animaciones**: Transiciones suaves con Tailwind
- **PWA Ready**: Preparado para Progressive Web App

## 🔧 Configuración Avanzada

### Variables de Entorno (Opcionales)
\`\`\`env
# No se requieren variables de entorno
# Las APIs utilizadas son públicas y gratuitas
\`\`\`

### Personalización
- Modificar idiomas disponibles en `app/page.tsx`
- Ajustar límites de palabras en la configuración
- Personalizar temas en `app/globals.css`

