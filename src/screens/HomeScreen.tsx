import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  Image,
  ActivityIndicator,
} from "react-native";
import { GoogleSignin } from "@react-native-google-signin/google-signin";

interface HomeScreenProps {
  userInfo: any;
  onLogout: () => void;
}

export default function HomeScreen({ userInfo, onLogout }: HomeScreenProps) {
  const [loading, setLoading] = useState(false);

  const signOut = async () => {
    console.log("Attempting to sign out...");
    try {
      setLoading(true);
      await GoogleSignin.signOut();
      console.log("✅ User signed out successfully.");
      onLogout();
    } catch (error) {
      console.error("🔴 Sign-out error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4285F4" />
          <Text style={styles.loadingText}>Signing out...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={{ uri: userInfo?.photo }}
          style={styles.profileImage}
        />
        <Text style={styles.welcome}>Welcome</Text>
        <Text style={styles.userName}>{userInfo?.name}</Text>
        <Text style={styles.email}>{userInfo?.email}</Text>
        <View style={styles.signOutButton}>
          <Button title="Sign Out" onPress={signOut} color="#d9534f" />
        </View>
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
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: "#555",
  },
  card: {
    backgroundColor: "#fff",
    paddingVertical: 30,
    paddingHorizontal: 25,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
    width: "90%",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  welcome: {
    fontSize: 18,
    color: "#666",
  },
  userName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
    marginTop: 5,
  },
  email: {
    fontSize: 15,
    color: "#777",
    marginVertical: 10,
  },
  signOutButton: {
    marginTop: 15,
    width: "60%",
  },
});