import React, { useEffect, useRef, useState } from "react";
import { ImageBackground, ScrollView, Text, View } from "react-native";
import { LevelItem } from "../../components/GameMap/LevelItem/Levelitem";
import backgroundMap from "../../assets/FondoNuebes.png";
import Game from "../Game/Game";
import { styles } from "./GameMapStyles";
import { FontAwesome } from '@expo/vector-icons';
import { useTrivia } from '../../Context/TriviaContext'
import { useSqliteServices } from "../../Services/SqliLiteServices";
import type { preg_Res } from '../../Interfaces/Game'


const LEVELS_PER_SECTION = 15;

export default function GameMap() {
  const ctx = useTrivia();
  const TOTAL_LEVELS = ctx.totalLevels;
  const sqlManage = useSqliteServices()



  const scrollViewRef = useRef<ScrollView>(null);
  const [gamestart, setGameStart] = useState<boolean>(false);
  const [pregunta, setPregunta] = useState<string>("");
  const [respuestas, setRespuestas] = useState<preg_Res[]>([]);
const [posY, setPosY] = useState(0);

  const levels = Array.from(
    { length: TOTAL_LEVELS },
    (_, i) => TOTAL_LEVELS - i,
  );
  const sections = [];

  for (let i = 0; i < levels.length; i += LEVELS_PER_SECTION) {
    sections.push(levels.slice(i, i + LEVELS_PER_SECTION));
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: false });
    }, 100);

    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (gamestart) {

      const cargarDatos = async () => {
        const texto = await sqlManage.ObtenerPregunta(ctx.level);
        const resp = await sqlManage.ObtenerRespuestas(ctx.level);
           ctx.SetPosY(posY);
        setPregunta(texto);
        setRespuestas(resp);
      };

      cargarDatos();
    }
  }, [gamestart, ctx.level]);




  return (
    <>

      {gamestart ?

        <Game pregunta={pregunta} respuestas={respuestas} />

        :
        <ImageBackground
          source={backgroundMap}
          style={styles.screen}
          imageStyle={styles.clouds}
        >
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
              onScroll={(event) =>setPosY(event.nativeEvent.contentOffset.y) }
          >

            {sections.map((sectionLevels, sectionIndex) => {
              const tramoNumber = sections.length - sectionIndex; // abajo = 1
              return (
                <View key={sectionIndex} style={styles.sectionContainer}>
                  <Text style={styles.sectionText}>{ctx.secciones[tramoNumber] ?? "FIN"}</Text>
                  {sectionLevels.map((lvl, index) => (
                    <LevelItem

                      key={lvl}
                      level={lvl}
                      isLast={index === sectionLevels.length - 1}
                      setGameStart={setGameStart}
                    />
                  ))}
                </View>
              );
            })}

            <Text style={styles.sectionText}>{ctx.secciones[0]}</Text>
          </ScrollView>

          <View
            style={{
              position: 'absolute',
              bottom: 150,
              right: 30,
              backgroundColor: '#0774e9',
              padding: 17,
              borderRadius: 50,
              elevation: 5,
              shadowColor: '#000',
              shadowOpacity: 0.3,
              shadowRadius: 4,
              shadowOffset: { width: 0, height: 2 },
            }}
          >
            <FontAwesome name="arrow-up" size={30} color="white" onPress={() => {
              scrollViewRef.current?.scrollTo({
                y: Math.max(ctx.posY , 0),
                animated: true
              });
            }} />
          </View>

        </ImageBackground>
      }
    </>
  );
}
