import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  const [userInfo, setUserInfo] = useState<any>(null);

  // Configure Google Signin once on mount
  useEffect(() => {
    console.log("Component mounted. Configuring Google Sign-In...");
    GoogleSignin.configure({
      webClientId:
        "489538761629-hpo51mucukarh360mpbltato727g1n80.apps.googleusercontent.com",
      offlineAccess: true,
    });
  }, []);

  const handleLoginSuccess = (userInfo: any) => {
    console.log("👤 [APP] Login successful, setting user info");
    setUserInfo(userInfo);
  };

  const handleLogout = () => {
    console.log("👤 [APP] Logout successful, clearing user info");
    setUserInfo(null);
  };

  console.log(
    `🔄 App rendering. UserInfo exists: ${!!userInfo}`
  );

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <AppNavigator
        userInfo={userInfo}
        onLoginSuccess={handleLoginSuccess}
        onLogout={handleLogout}
      />
    </NavigationContainer>
  );
}

