# Sculpt · App de fitness

App móvil de entrenamiento y nutrición hecha con React Native y Expo.

## Pantallas

- Splash, onboarding, registro e inicio de sesión
- Configuración inicial del perfil
- Dashboard con el resumen del día
- Rutinas de entrenamiento
- Nutrición
- Perfil

## Tecnologías

React Native 0.81 · Expo 54 · TypeScript · React Navigation (stack y tabs) · Lucide Icons · expo-linear-gradient

## Estructura

```text
src/
├── navigation/   # AppNavigator: navegación por stack y tabs
├── screens/      # Pantallas de la app
└── theme/        # Colores y estilos compartidos
```

## Cómo ejecutarlo

```bash
npm install
npm start         # abre Expo; escanea el QR con Expo Go
npm run android   # emulador Android
npm run web       # versión web
```
