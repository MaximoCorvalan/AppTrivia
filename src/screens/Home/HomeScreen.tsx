import React, { useEffect, useRef, useState } from "react";
import { View, Text, Image, ImageBackground, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Audio } from "expo-av";
import ButtonHome from "../../components/Home/ButtonHome/ButtonHome";
import { RootStackParamList } from "../../Interfaces/Game";
import { styles } from "./HomeScreenStyle";
import imgP from "../../assets/FondoBannerP.png";
import ImageFondo from "../../assets/FondoNuebes.png";
import { Linking, Alert } from "react-native";
import { useTrivia } from "../../Context/TriviaContext";
import { useSqliteServices } from "../../Services/SqliLiteServices"
type HomeScreenNavigationProp = NativeStackNavigationProp<
RootStackParamList,
"Home"
>;

const compartirPorWhatsapp = async () => {
  //aca preguntar el nivel, si es menor a x cantidad entonces que diga che viste esta ap´p ?
  const Mensaje =
  "Che, bajate esta app peronista <link>. Yo ya soy nivel 33, a ver si logras alcanzarme";
  const url = `whatsapp://send?text=${encodeURIComponent(Mensaje)}`;
  
  const soporta = await Linking.canOpenURL(url);
  if (!soporta) {
    Alert.alert("WhatsApp no está instalado");
    return;
  }
  Linking.openURL(url); // Abre WhatsApp y muestra el selector de contacto/chat
};
export default function HomeScreen() {

  const ctx = useTrivia();
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const soundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    let mounted = true;

    const iniciarMusica = async () => {
      if (soundRef.current) return; // ya cargada
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });

      const { sound } = await Audio.Sound.createAsync(
        require("../../assets/MusicaBack.mp3"),
        { isLooping: true, volume: 0.4 },
      );

      if (!mounted) {
        await sound.unloadAsync();
        return;
      }

      soundRef.current = sound;
      await sound.playAsync();
    };

    iniciarMusica();

    return () => {
      mounted = false;
      if (soundRef.current) {
        soundRef.current.unloadAsync(); // no devolver la Promise
        soundRef.current = null;
      }
    };
  }, []);




  return (
    <View style={styles.container}>
      <ImageBackground
        source={ImageFondo}
        style={styles.contImgBack}
        imageStyle={styles.contImgBack}
        resizeMode="cover"
      >
        <View style={styles.conteinerImg}>
          <Image source={imgP} style={styles.image} resizeMode="contain" />
        </View>
      </ImageBackground>

      <View style={styles.bottom}>
        <View style={styles.profileCard}>
          <Text style={styles.level}>Nivel {ctx.level}</Text>
          <Text style={styles.role}>{ctx.section}</Text>
        </View>

        <View style={styles.contBotos}>
          <ButtonHome
            title="JUGAR"
            onPress={() => navigation.navigate("Game")}
          />
          <ButtonHome
            title="CONFIGURACION"
            onPress={() => navigation.navigate("Settings")}
          />
        </View>

        <View style={styles.shareCard}>
          <Pressable onPress={compartirPorWhatsapp}>
            <Text style={styles.shareTitle}>Invita a tus amigos</Text>
            <Text style={styles.shareText}>
              Comparti el juego y subi de nivel mas rapido
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
