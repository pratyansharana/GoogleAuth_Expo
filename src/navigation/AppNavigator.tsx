import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";

export type RootStackParamList = {
  Login: undefined;
  Home: { userInfo: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

interface AppNavigatorProps {
  userInfo: any;
  onLoginSuccess: (userInfo: any) => void;
  onLogout: () => void;
}

export default function AppNavigator({ userInfo, onLoginSuccess, onLogout }: AppNavigatorProps) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {userInfo ? (
        <Stack.Screen name="Home">
          {() => <HomeScreen userInfo={userInfo} onLogout={onLogout} />}
        </Stack.Screen>
      ) : (
        <Stack.Screen name="Login">
          {() => <LoginScreen onLoginSuccess={onLoginSuccess} />}
        </Stack.Screen>
      )}
    </Stack.Navigator>
  );
}