import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Dimensions, Animated, Text, ImageBackground, SafeAreaView } from 'react-native';
import { Accelerometer } from 'expo-sensors';

const { width, height } = Dimensions.get('window');
const BALL_SIZE = 100;

export default function App() {
  const position = useRef(
    new Animated.ValueXY({ x: width / 2 - BALL_SIZE / 2, y: height / 2 - BALL_SIZE / 2 })
  ).current;

  const velocity = useRef({ x: 0, y: 0 }).current;
  const [sensorData, setSensorData] = useState({ x: 0, y: 0, z: 0 });

  // ESTADO: Almacena los límites y la altura real de la cancha (la imagen)
  const [fieldLimits, setFieldLimits] = useState({ top: 0, height: height, left: 0, right: width });

  useEffect(() => {
    Accelerometer.setUpdateInterval(16); // ~60Hz

    const subscription = Accelerometer.addListener((data) => {
      setSensorData(data);

      const gravityFactor = 9.81 * 2.5;
      const responsiveness = 2.2;

      const ax = data.x * gravityFactor * responsiveness;
      const ay = -data.y * gravityFactor * responsiveness;

      updatePhysics(ax, ay);
    });

    // Limpieza al desmontar
    return () => subscription && subscription.remove();
  }, [fieldLimits]); 
  
  // Función llamada cuando la imagen de fondo se renderiza
  const handleLayout = (event) => {
    const { x, y, width: w, height: h } = event.nativeEvent.layout;
    
    // Almacenamos la posición superior (y) y la altura total (h) de la cancha
    setFieldLimits({
        top: y,       
        height: h, 
        left: x,
        right: x + w,
    });
  };


  const updatePhysics = (ax, ay) => {
    // Definimos los límites de rebote usando la información de la imagen de la cancha
    const OFFSET_Y = fieldLimits.top; // Borde superior de la imagen (distancia desde el tope de la pantalla)
    const MAX_Y = fieldLimits.height + fieldLimits.top - BALL_SIZE; // Borde inferior de la imagen
    const MAX_X = fieldLimits.right - BALL_SIZE; 
    const OFFSET_X = fieldLimits.left;
    
    const dt = 0.016;

    velocity.x += ax * dt;
    velocity.y += ay * dt;

    // Fricción
    const friction = 0.985;
    velocity.x *= friction;
    velocity.y *= friction;

    // Integrar posición
    position.setValue({
      x: position.x._value + velocity.x * dt * 100,
      y: position.y._value + velocity.y * dt * 100,
    });

    // Rebotes
    let px = position.x._value;
    let py = position.y._value;
    const BOUNCE_DAMPING = -0.6;

    // Rebote horizontal
    if (px < OFFSET_X) {
      px = OFFSET_X;
      velocity.x *= BOUNCE_DAMPING;
    }
    if (px > MAX_X) {
      px = MAX_X;
      velocity.x *= BOUNCE_DAMPING;
    }
    
    // Rebote vertical (USA LÍMITES DE LA IMAGEN)
    if (py < OFFSET_Y) {
      py = OFFSET_Y; // Tope de la imagen
      velocity.y *= BOUNCE_DAMPING;
    }
    if (py > MAX_Y) {
      py = MAX_Y; // Base de la imagen
      velocity.y *= BOUNCE_DAMPING;
    }

    position.setValue({ x: px, y: py });
  };

  return (
    // SafeAreaView asegura que el contenido no quede debajo del notch/Dynamic Island
    <SafeAreaView style={styles.container}>
      {/* Fondo con imagen de cancha. onLayout detecta su altura y posición reales. */}
      <ImageBackground
        source={require('./assets/cancha2.jpeg')} // ⚽ Tu imagen de cancha
        style={styles.background}
        resizeMode="cover"
        onLayout={handleLayout} // <-- AQUÍ se capturan los límites
      >
        {/* Datos debug */}
        <View style={styles.dataContainer}>
          <Text style={styles.dataText}>X: {sensorData.x.toFixed(2)}</Text>
          <Text style={styles.dataText}>Y: {sensorData.y.toFixed(2)}</Text>
          <Text style={styles.dataText}>Z: {sensorData.z.toFixed(2)}</Text>
        </View>

        {/* Balón */}
        <Animated.Image
          source={require('./assets/nike-removebg-preview.png')} // ⚽ Tu imagen de balón
          style={[styles.ball, position.getLayout()]}
        />
      </ImageBackground>
    </SafeAreaView>
  );
}

// ------------------------
// Estilos
// ------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // El color que verás en las zonas no cubiertas por SafeAreaView
  },
  background: {
    flex: 1, // Ocupa todo el espacio disponible dentro de SafeAreaView
    width: '100%',
    height: '100%',
  },
  ball: {
    width: BALL_SIZE,
    height: BALL_SIZE,
    position: 'absolute',
  },
  dataContainer: {
    position: 'absolute',
    top: 10, 
    left: 10,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 8,
    borderRadius: 6,
    zIndex: 10,
  },
  dataText: {
    color: 'white',
    fontSize: 26,
  },
});