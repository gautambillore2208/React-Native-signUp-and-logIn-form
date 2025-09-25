import { View, Text, Image, StyleSheet, TextInput } from "react-native";
import React from "react";
import Button from "@/components/Button";
import { useRouter } from "expo-router";

const SignUp = () => {
  const router = useRouter();
  const onRegister = () => {
    router.navigate("/Login");
  };

  return (
    <View style={{ flex: 1 }}>
      <Image
        source={require("../assets/images/Register.jpg")}
        style={styles.headerImage}
        resizeMode="cover"
      />
      <View style={styles.form}>
        <Text style={styles.title}>Welcome Back😎 </Text>
        <TextInput
          placeholder="Enter your Name"
          placeholderTextColor="#999"
          style={styles.input}
          keyboardType="email-address"
        />

        <TextInput
          placeholder="Enter your Email"
          placeholderTextColor="#999"
          style={styles.input}
          keyboardType="email-address"
        />

        <TextInput
          placeholder="Enter your Password"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
        />
        <TextInput
          placeholder="ReEnter your Password"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
        />
        <Button title={"Register"} onPress={onRegister} />
      </View>
    </View>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  headerImage: {
    width: "100%",
    height: 500,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  form: {
    flex: 1,
    padding: 20,
    marginTop: -30,
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: "#fefefe",
    fontSize: 16,
  },
});
