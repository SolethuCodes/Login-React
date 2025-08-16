import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { TouchableOpacity } from "react-native";

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(null);

  const handleLogin = () => {
    if (username.trim().length === 0 || password.trim().length === 0) {
      setLoginMessage("❌ Please enter both username and password.");
      setIsLoggedIn(false);
    } else if (username === "admin" && password === "1234") {
      setLoginMessage("✅ Login successful!");
      setIsLoggedIn(true);
    } else {
      setLoginMessage("❌ Invalid credentials. Try again.");
      setIsLoggedIn(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, please log in</Text>

      <TextInput
        placeholder="Username"
        placeholderTextColor="#666"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#666"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      {loginMessage ? (
        <Text
          style={[styles.message, isLoggedIn ? styles.success : styles.error]}
        >
          {loginMessage}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f2f2f2",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    width: "80%",
    height: 50,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginVertical: 5,
    backgroundColor: "#fff",
  },
  message: {
    marginTop: 10,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  success: {
    color: "green",
  },
  error: {
    color: "red",
  },
  button: {
  width: '80%',
  backgroundColor: '#4CAF50', 
  paddingVertical: 12,
  borderRadius: 8,
  marginTop: 10,
  alignItems: 'center',
},
buttonText: {
  color: '#fff', 
  fontSize: 18,
  fontWeight: 'bold',
},

});
