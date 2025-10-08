# ⚽ Simulador de Movimiento de Balón por Inclinación (Sensor Ball)

Este proyecto es una aplicación móvil desarrollada en **React Native (Expo)** que transforma un smartphone en un plano de control interactivo. Utiliza el acelerómetro del dispositivo para simular la fuerza de la gravedad, permitiendo al usuario *"inclinar"* una cancha de fútbol virtual y hacer rodar un balón de manera realista.

El objetivo principal es demostrar la **captura y procesamiento de datos de sensores en tiempo real** para controlar elementos de la interfaz de usuario con precisión física.

---
<p align="center">
  <img src="./assets/Captura.gif" width="400" alt="Captura de mi aplicacion terminada" />
</p>
---

## 🛠 Tecnología y Componentes Clave

| Componente | Uso / Función |
|-----------|---------------|
| **React Native (Expo)** | Framework principal para el desarrollo multiplataforma (iOS y Android). |
| **expo-sensors (Accelerometer)** | Captura los datos de aceleración en los ejes X, Y y Z del dispositivo en tiempo real. |
| **Animated API (React Native)** | Maneja la posición del balón fuera del ciclo de renderizado, optimizando la fluidez del movimiento. |
| **Dimensions** | Obtiene el ancho y alto exactos de la pantalla para calcular los límites de la cancha. |
| **SafeAreaView y onLayout** | Garantizan que la aplicación se adapte a las áreas seguras del dispositivo y que los límites de rebote se calculen correctamente. |

---

## ⚙️ Funcionamiento Técnico

### 1️⃣ Captura de Datos (Accelerometer.addListener)
El acelerómetro se configura para actualizar datos cada **16ms (~60 FPS)**, logrando una experiencia fluida.

### 2️⃣ La Función `updatePhysics` (El Motor del Juego)
Esta función central sigue un modelo básico de física:

- **Aceleración (a):** Los valores crudos del acelerómetro actúan como fuerza sobre el balón.
- **Velocidad (v):** Se integra la aceleración en el tiempo (`dt = 0.016s`) y se aplica fricción (`0.985`) para que el balón se detenga en reposo.
- **Posición (p):** Se actualiza el `position.setValue()` para mover el balón en pantalla.

### 3️⃣ Detección de Colisiones y Rebote
Se comprueban los límites en cada ciclo:

- Si el balón toca un borde, se fija su posición en ese límite.
- La velocidad en el eje de colisión se invierte y se reduce con **BOUNCE_DAMPING = -0.6** para simular pérdida de energía.

### 4️⃣ Límites Dinámicos de la Cancha
Se usa `onLayout` del `<ImageBackground>` para medir su tamaño real y garantizar que el balón rebote exactamente en los bordes visibles.

---

## ✨ Características de la Interfaz

- **Visualización de Datos:** Muestra los valores de X, Y, Z en la esquina superior izquierda en tiempo real.
- **Cancha Personalizada:** Usa una imagen de cancha (`cancha2.jpeg`) como fondo.
- **Balón Animado:** Una imagen PNG transparente se mueve suavemente gracias a la simulación física.

---

## 🧩 Instalación y Prueba

1. Asegúrate de tener **Node.js** y **Expo Go** instalados.
2. Instala dependencias:  
   ```bash
   expo install expo-sensors
   ```
3. Coloca las imágenes `cancha2.jpeg` y `nike-removebg-preview.png` en la carpeta **assets/**.
4. Inicia el servidor:  
   ```bash
   npm start
   # o
   expo start
   ```
5. Escanea el código QR con Expo Go y comienza a inclinar tu dispositivo para mover el balón.

---

Hecho con ⚡ y ❤️ para demostrar el poder de los sensores en apps móviles.
