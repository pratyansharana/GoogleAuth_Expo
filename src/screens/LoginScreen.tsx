import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from "react-native";
import {
  GoogleSignin,
  GoogleSigninButton,
} from "@react-native-google-signin/google-signin";

interface LoginScreenProps {
  onLoginSuccess: (userInfo: any) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [loading, setLoading] = useState(false);

  const signIn = async () => {
    console.log("➡️ [SIGN-IN] Attempting to sign in...");
    try {
      setLoading(true);
      await GoogleSignin.hasPlayServices();
      const user = await GoogleSignin.signIn();

      console.log("✅ [SIGN-IN] Success! Full response object received:");
      console.log(JSON.stringify(user, null, 2));

      if (user.type === "success" && user.data.user) {
        console.log("👤 [SIGN-IN] Extracted user info and calling onLoginSuccess.");
        onLoginSuccess(user.data.user);
      } else {
        console.log("[SIGN-IN] Sign-in was not of type 'success' or user data is missing.");
      }
    } catch (error: any) {
      console.error("❌ [SIGN-IN] An error occurred:");
      console.error(JSON.stringify(error, null, 2));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4285F4" />
          <Text style={styles.loadingText}>Please wait...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.loginContainer}>
        <Text style={styles.title}>Sign in with Google</Text>
        <GoogleSigninButton
          style={styles.googleButton}
          size={GoogleSigninButton.Size.Wide}
          color={GoogleSigninButton.Color.Dark}
          onPress={signIn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f7",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  loginContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#333",
    marginBottom: 30,
  },
  googleButton: {
    width: 250,
    height: 55,
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: "#555",
  },
});