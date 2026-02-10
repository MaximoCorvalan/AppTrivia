import React from "react";
import { View, Text, Pressable, GestureResponderEvent } from "react-native";
import { styles } from "./ButtonHomeStyles";

interface ButtonHomeProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
}

export default function ButtonHome({ title, onPress }: ButtonHomeProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.boton,
        pressed && styles.botonPresionado,
      ]}
    >
      <Text style={styles.texto}>{title}</Text>
    </Pressable>
  );
}
