import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { LevelItem } from '../../components/GameMap/LevelItem/Levelitem';
import { styles } from '../GameMap/GameMapStyles';

export default function GameMap() {
  // Creamos 20 niveles
  const levels = Array.from({ length: 20 }, (_, i) => i + 1);

  return (
    <ScrollView contentContainerStyle={{ paddingVertical: 20 }}>
      {levels.map((lvl, index) => (
        <LevelItem
          key={lvl}
          level={lvl} // number
          isLast={index === levels.length - 1} // boolean
        />
      ))}

      {/* Separador de sección */}
      <View style={{ marginTop: 20 }}>
        <Text style={styles.sectionText}>Sección 1</Text>
      </View>
    </ScrollView>
  );
}
