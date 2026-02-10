import React from 'react';
import { View, Text, Image } from 'react-native';
import ButtonHome from '../../components/Home/ButtonHome/ButtonHome';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../Interfaces/Game';
import { styles } from '../Home/HomeScreenStyle';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <View style={styles.container}>
      {/* PARTE SUPERIOR */}
      <View style={styles.conteinerImg}>
        <Image
          source={{
            uri: 'https://imgs.search.brave.com/E2LEXR9kEQWJ8aMROBRy-yl9cjtA973M6lX2KWSgTvg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kaWFy/aW9wdWJsaWNhYmxl/LmNvbS93cC1jb250/ZW50L3VwbG9hZHMv/MjAxOS8xMi9Bcmdl/bnRpbmEtUGVsZWEt/dW5vLXB1ZWRlLWx1/Y2hhci1jb250cmEt/RXNwZXJ0LUxhdmFn/bmEtQ2FycmklQzMl/QjMtTWFjcmktZWwt/ZCVDMyVCM2xhci1B/bGJlcnRvLUZlcm4l/QzMlQTFuZGV6LURl/bC1DYSVDMyVCMW8t/eS1DcmlzdGluYS1G/ZXJuJUMzJUExbmRl/ei1DciVDMyVBOWRp/dG9zLUBtYXRpbWF6/emFnYXR0aS5qcGc',
          }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* PARTE INFERIOR */}
      <View style={styles.bottom}>
        <View style={styles.profileCard}>
          <Text style={styles.level}>Nivel 33</Text>
          <Text style={styles.role}>🧢 Descamisado</Text>
        </View>

        <View style={styles.contBotos}>
          <ButtonHome title="JUGAR" onPress={() => navigation.navigate('Game')} />
          <ButtonHome title="CONFIGURACIÓN" onPress={() => navigation.navigate('Settings')} />
          <ButtonHome title="DONAR" onPress={() => navigation.navigate('Donate')} />
        </View>

        <View style={styles.shareCard} onTouchStart={() => alert('compartió')}>
          <Text style={styles.shareTitle}>🎮 Invitá a tus amigos</Text>
          <Text style={styles.shareText}>
            Compartí el juego y subí de nivel más rápido
          </Text>
        </View>
      </View>
    </View>
  );
}
