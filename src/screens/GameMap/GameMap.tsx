import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import { LevelItem } from '../../components/GameMap/LevelItem/Levelitem';
import Game from '../Game/Game';

const TOTAL_LEVELS = 30;      // Puedes cambiarlo dinámicamente
const LEVELS_PER_SECTION = 15;

export default function GameMap() {
   const scrollViewRef = useRef<ScrollView>(null);  // <-- referencia
  // Genera los números de nivel en orden DESCENDENTE (de mayor a menor)
  const levels = Array.from({ length: TOTAL_LEVELS }, (_, i) => TOTAL_LEVELS - i);
  const [gamestart,SetGameStart]=useState<boolean>(false)
  const [level,SetLavel]=useState<number|null>(null)
  // Agrupa los niveles en secciones de 15 (manteniendo el orden descendente)
  const sections = [];
  for (let i = 0; i < levels.length; i += LEVELS_PER_SECTION) {
    sections.push(levels.slice(i, i + LEVELS_PER_SECTION));
  }
  useEffect(()=>
    {
       setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: false });
    }, 100); 

    },[])



  return (
  gamestart ? (
    <Game lavel={level} />
  ) : (
    <ScrollView
      ref={scrollViewRef}
      contentContainerStyle={{ paddingVertical: 20 }}
    >
      {sections.map((sectionLevels, sectionIndex) => (
        <View key={sectionIndex}>
          {sectionIndex !== 0 && (
            <Text style={styles.sectionText}>
              Sección {sectionIndex + 1}
            </Text>
          )}

          {sectionLevels.map((lvl, index) => (
            <LevelItem
              key={lvl}
              level={lvl}
              isLast={index === sectionLevels.length - 1}
              setSelectedLevel={SetLavel}
              setGameStart={SetGameStart}
            />
          ))}
        </View>
      ))}

      <Text style={styles.sectionText}>
        Inicia el recorrido
      </Text>
    </ScrollView>
  )
);

}

const styles = StyleSheet.create({
  sectionText: {
    textAlign: 'center',
    width:"100%",
    backgroundColor:"#4899f5",
    padding:10,
    marginVertical: 20,
    fontWeight: 'bold',
    fontSize:18,
    color: '#f7f2f2',
  },
});