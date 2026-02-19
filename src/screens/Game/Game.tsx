import React, { useEffect, useState } from "react";
import { Alert, ImageBackground, Modal, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import imgFondo from "../../assets/FondoGame.png";
import mobileAds from 'react-native-google-mobile-ads';
import { styles } from "./GameStyle";
import {
  AdEventType,
  RewardedAd,
  RewardedAdEventType,TestIds 
} from 'react-native-google-mobile-ads';
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../Interfaces/Game";
import { useNavigation } from "@react-navigation/native";
import { useTrivia} from '../../Context/TriviaContext'

type GameNavigationProp = NativeStackNavigationProp<RootStackParamList, "Game">;
interface GameProps {
  lavel: number | null;
}
const adUnitId =TestIds.REWARDED;



const mostrarAnuncio = (onReward: () => void) => {
  const rewarded = RewardedAd.createForAdRequest(TestIds.REWARDED);

  const unsubscribeAll = () => {
    unsubscribeLoaded();
    unsubscribeReward();
    unsubscribeClosed();
    unsubscribeError();
  };

  const unsubscribeLoaded = rewarded.addAdEventListener(
    RewardedAdEventType.LOADED,
    () => rewarded.show()
  );

  const unsubscribeReward = rewarded.addAdEventListener(
    RewardedAdEventType.EARNED_REWARD,
    () => onReward()
  );

  // 👇 CIERRE usa AdEventType
  const unsubscribeClosed = rewarded.addAdEventListener(
    AdEventType.CLOSED,
    unsubscribeAll
  );

  // 👇 ERROR usa AdEventType
  const unsubscribeError = rewarded.addAdEventListener(
    AdEventType.ERROR,
    () => {
      unsubscribeAll();
      Alert.alert("Error", "No se pudo cargar el anuncio.");
    }
  );

  rewarded.load();
};

export default function Game({ lavel }: GameProps) {
  const ctx = useTrivia();
  const navigation = useNavigation<GameNavigationProp>();

  const [counter, setCounter] = useState<number>(15);

  const [respuestaSeleccionada, setRespuestaSeleccionada] = useState<number | null>(null);
  const [isResolved, setIsResolved] = useState<boolean>(false);

  // respuesta correcta (luego vendra de tu BD)
  const respuestaCorrecta = 1;

  // timer
  useEffect(()=>
    {
        mobileAds().initialize();
    },[])
useEffect(() => {
  if (isResolved || ctx.intento <= 0) return;

  const id = setInterval(() => {
    setCounter((prev) => {
      if (prev <= 1) {
        ctx.setIntento((prevIntentos) => Math.max(prevIntentos - 1, 0));
        return 15;
      }
      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(id);
}, [ctx.intento]);

  // elegir respuesta
  const ChequearRespuesta = (posR: number) => {
    if (ctx.intento <= 0 ) return; // bloquea si sin intentos o ya resuelto

    setRespuestaSeleccionada(posR);

    if (posR === respuestaCorrecta) {

      //ACA ACTUALIZAR PREGUNTA
      ctx.setLevel(prev=>prev+1)
      setIsResolved(true);
      return;
    }

     ctx.setIntento((prev) => Math.max(prev - 1, 0));
  };

  // estilo dinamico de respuesta
  const getAnswerStyle = (pos: number) => {
   

    if (pos === respuestaSeleccionada) {
      return [
        styles.AnswersStyle,
        pos === respuestaCorrecta ? styles.AnswerStyleC : styles.AnswerStyleI,
      ];
    }

    return styles.AnswersStyle;
  };

  return (
    <ImageBackground source={imgFondo} style={styles.background} resizeMode="cover">
      <SafeAreaView style={styles.conteinerView}>
        <View style={styles.topInfoRow}>
          <View style={styles.infoBadge}>
            <Text style={styles.infoValue}>{counter}</Text>
            <Text style={styles.infoLabel}>SEG</Text>
          </View>

          <View style={styles.levelBadge}>
            <Text style={styles.levelLabel}>NIVEL</Text>
            <Text style={styles.levelValue}>{ctx.level ?? "-"}</Text>
          </View>

          <View style={styles.infoBadge}>
            <Text style={styles.infoValue}>{ctx.intento}</Text>
            <Text style={styles.infoLabel}>INTENTOS</Text>
          </View>
        </View>

        <View style={styles.conteinerQuestion}>
          <Text style={styles.label}>En que ano se dio la primera junta eterna de 1993?</Text>
        </View>

        <View style={styles.conteinerAnswers}>
          {[1, 2, 3, 4].map((num) => (
            <Pressable key={num} onPress={() => ChequearRespuesta(num)}>
              <Text style={getAnswerStyle(num)}>Respuesta {num}</Text>
            </Pressable>
          ))}
        </View>


        {ctx.intento === 0 && (
                <Modal transparent visible={ctx.intento === 0} animationType="fade">
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>Intentos agotados</Text>
              <Text style={styles.modalSubtitle}>Mirá un video para obtener 1 intento extra o espere 3 horas y vuelva a intentarlo</Text>

              <Pressable
                style={styles.modalButton}
                onPress={() => mostrarAnuncio(() => ctx.setIntento(1))}
              >
                <Text style={styles.modalButtonText}>Ver anuncio</Text>
              </Pressable>
                <Pressable
                style={styles.modalButton}
                onPress={()=>navigation.navigate("Home")}
              >
                <Text style={styles.modalButtonText} >Volver</Text>
              </Pressable>
            </View>
          </View>
        </Modal>

)}

      </SafeAreaView>


    </ImageBackground>
  );
}
