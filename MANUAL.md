# 📱 Crea tu App con React Native y Expo

Este manual te guiará paso a paso desde la configuración inicial hasta ver tu aplicación corriendo en tu celular, utilizando **React Native** y **Expo**, de forma reusable para cualquier proyecto futuro.

---

## 🚀 1. Requisitos Previos

Antes de empezar, asegúrate de tener instalados estos elementos:

### 🟢 A. Node.js (Ambiente de JavaScript)

Necesario para ejecutar JavaScript fuera del navegador y usar `npm` para instalar dependencias.

**Instalación:**  
Descarga la versión **LTS (Long Term Support)** desde [Node.js](https://nodejs.org/).

Verifica la instalación en tu terminal:

```bash
node -v
npm -v
```

### 📲 B. Expo Go (App Móvil)

Aplicación para probar tu desarrollo en tiempo real en tu smartphone.

- [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- [Apple App Store](https://apps.apple.com/app/expo-go/id982107779)

### 💻 C. Editor de Código

Usa [VS Code](https://code.visualstudio.com/) para aprovechar autocompletado, integración con Git y terminal integrada.

---

## 🛠️ 2. Instalación de la Herramienta Principal

Instala la **CLI de Expo** de forma global:

```bash
npm install -g expo-cli
```

Verifica la instalación:

```bash
expo --version
```

Esto te permitirá usar `expo` desde cualquier carpeta de tu sistema.

---

## 🏗️ 3. Crear y Configurar el Proyecto

1. **Crear el proyecto:**

```bash
expo init mi-app
```

2. **Elegir plantilla:**  
Selecciona la opción `blank` (proyecto vacío).

3. **Entrar al directorio del proyecto:**

```bash
cd mi-app
```

---

## 📦 4. Instalar Librerías Adicionales

Instala librerías con `expo install` para garantizar compatibilidad:

```bash
expo install expo-sensors react-native-safe-area-context
```

Otros paquetes comunes:

- **react-navigation** → navegación entre pantallas  
- **axios** → peticiones HTTP  
- **react-native-reanimated** → animaciones avanzadas  

---

## 🗂️ 5. Estructura Recomendada del Proyecto

```
mi-app/
│
├─ assets/             # Imágenes, sonidos, fuentes
├─ components/         # Componentes reutilizables
├─ screens/            # Pantallas de la app
├─ App.js              # Archivo principal
├─ package.json
└─ app.json            # Configuración de Expo
```

Mantener esta estructura facilita escalar tu aplicación.

---

## 🔧 6. Control de Versiones (Git)

Inicializa un repositorio Git:

```bash
git init
git add .
git commit -m "Initial commit"
```

Crea un repositorio en GitHub y conecta tu proyecto:

```bash
git remote add origin <URL_DEL_REPOSITORIO>
git push -u origin main
```

---

## ▶️ 7. Ejecutar y Probar la Aplicación

1. **Iniciar el servidor de desarrollo:**

```bash
npm start
# o
expo start
```

2. **Metro Bundler:**  
Se abrirá en el navegador mostrando un **código QR**.

3. **Probar en tu teléfono:**  
Abre Expo Go en tu smartphone y escanea el QR.

¡Tu app se cargará automáticamente! Cada cambio en `App.js` se recargará en tiempo real.

---

## 💡 8. Buenas Prácticas

- **Separar lógica y componentes:** usa carpetas `components` y `screens`.
- **Usar constantes y estilos reutilizables:** facilita cambios globales.
- **Depuración:** utiliza `console.log` y la opción **Debug JS Remotely** en Expo Go.
- **Variables de entorno:** crea `.env` y usa `expo-constants` para manejar API keys.
- **Optimizar assets:** comprime imágenes para mejorar rendimiento.
- **Commits pequeños y claros:** facilita el trabajo en equipo.
- **Probar en varios dispositivos:** Android e iOS pueden comportarse distinto.

---

## 📖 Recursos Recomendados

- [Documentación oficial de React Native](https://reactnative.dev/)
- [Documentación de Expo](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)

---

Hecho con ❤️ para cualquier desarrollador que quiera iniciar con React Native y Expo.
