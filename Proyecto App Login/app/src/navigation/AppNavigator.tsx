import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import AuthNavigator from "./AuthNavigator";
import MainNavigator from "./MainNavigator";

export default function AppNavigator() {
  const { token } = useContext(AuthContext);

  return token ? <MainNavigator /> : <AuthNavigator />;
}