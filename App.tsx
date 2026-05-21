import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { CartProvider } from "./src/contexts/CartContext";
import CatalogScreen from "./src/screens/CatalogScreen";
import CartScreen from "./src/screens/CartScreen";
import CheckoutScreen from "./src/screens/CheckoutScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Catálogo"
          screenOptions={{
            headerStyle: { backgroundColor: "#0A0A0A" },
            headerTintColor: "#FFFFFF",
            headerTitleStyle: { fontWeight: "bold" },
            headerShadowVisible: false,
          }}
        >
          <Stack.Screen
            name="Catálogo"
            component={CatalogScreen}
            options={{ title: "DROIMPORTS - Catálogo" }}
          />
          <Stack.Screen
            name="Carrinho"
            component={CartScreen}
            options={{ title: "Seu Pedido" }}
          />
          {/* Adicionando a rota de Checkout */}
          <Stack.Screen
            name="Checkout"
            component={CheckoutScreen}
            options={{ title: "Pagamento" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
