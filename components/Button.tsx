import React from "react"
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  GestureResponderEvent,
} from "react-native"

type ButtonProps = {
  title: string
  onPress: (event: GestureResponderEvent) => void
}

const Button: React.FC<ButtonProps> = ({ title, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  )
}

export default Button

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#5b74e2",
    alignItems: "center",
    paddingVertical: 15,
    borderRadius: 10,
  },
  text: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#ffffff",
  },
})
