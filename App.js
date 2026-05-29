import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';

// MQTT DESATIVADO TEMPORARIAMENTE
// import MQTTService from './src/services/mqttService';

// COMPONENTES
import StatusModal from './src/components/StatusModal';
import LightControl from './src/components/LightControl';
import Gauges from './src/components/Gauges';

// MQTT DESATIVADO TEMPORARIAMENTE
// const mqtt = new MQTTService();

export default function App() {

  // ESTADOS
  const [isConnected, setIsConnected] = useState(false);
  const [showError, setShowError] = useState(false);

  const [isLightOn, setIsLightOn] = useState(false);

  const [temp, setTemp] = useState(25);
  const [hum, setHum] = useState(60);

  // CONFIGURAÇÃO MQTT (DESATIVADA TEMPORARIAMENTE)
  /*
  const mqttConfig = {
    host: 'SEU_CLUSTER.s1.eu.hivemq.cloud',
    port: 8884,
    path: '/mqtt',
    user: 'SEU_USUARIO',
    pass: 'SUA_SENHA',
    clientId: 'RN_App_' + Math.random(),
  };
  */

  // MQTT DESATIVADO TEMPORARIAMENTE
  /*
  useEffect(() => {
    startConnection();
  }, []);
  */

  // SIMULAÇÃO DOS SENSORES
  useEffect(() => {

    const interval = setInterval(() => {

      setTemp((prev) => {

        const value = prev + (Math.random() * 2 - 1);

        return Number(value.toFixed(1));
      });

      setHum((prev) => {

        const value = prev + (Math.random() * 2 - 1);

        return Number(value.toFixed(1));
      });

    }, 2000);

    return () => clearInterval(interval);

  }, []);

  // MQTT DESATIVADO TEMPORARIAMENTE
  /*
  const startConnection = () => {

    setShowError(false);

    mqtt.connect(

      mqttConfig,

      (topic, message) => {

        console.log("Recebido:", topic, message);

        if (topic === 'casa/temp') {
          setTemp(parseFloat(message));
        }

        if (topic === 'casa/umid') {
          setHum(parseFloat(message));
        }

        if (topic === 'casa/luz') {
          setIsLightOn(message === '1');
        }
      },

      () => {

        console.log("MQTT conectado!");

        setIsConnected(true);

        mqtt.subscribe('casa/temp');
        mqtt.subscribe('casa/umid');
        mqtt.subscribe('casa/luz');
      },

      (err) => {

        console.log("Erro MQTT:", err);

        setIsConnected(false);

        setShowError(true);
      }
    );
  };
  */

  // CONTROLE LOCAL DA LUZ
  const toggleLight = () => {

    setIsLightOn(!isLightOn);

    // MQTT DESATIVADO TEMPORARIAMENTE
    /*
    const newState = isLightOn ? "0" : "1";

    mqtt.publish('casa/luz', newState);
    */
  };

  return (

    <View style={styles.container}>

      <Text style={styles.header}>
        Smart Home IoT
      </Text>

      {/* STATUS */}

      <Text style={styles.status}>
        Status: Simulação Local
      </Text>

      {/* CONTROLE DE LUZ */}

      <LightControl
        isLightOn={isLightOn}
        onToggle={toggleLight}
      />

      {/* GAUGES */}

      <Gauges
        temp={temp}
        hum={hum}
      />

      {/* MODAL */}

      <StatusModal
        visible={showError}
        onRetry={() => {}}
        onLater={() => setShowError(false)}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 20,
    alignItems: 'center',
  },

  header: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 40,
    marginBottom: 10,
  },

  status: {
    color: '#00FF99',
    fontSize: 16,
    marginBottom: 20,
  },

});