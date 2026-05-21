import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { CartContext } from "../contexts/CartContext";

export default function CheckoutScreen() {
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const navigation = useNavigation<any>();
  const [paymentMethod, setPaymentMethod] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFinish = () => {
    if (paymentMethod === "") {
      alert("Por favor, selecione uma forma de pagamento.");
      return;
    }
    // Mostra a tela de sucesso e limpa o carrinho Global (provando o funcionamento do contexto)
    setIsSuccess(true);
    clearCart();
  };

  if (isSuccess) {
    return (
      <View style={styles.successContainer}>
        <Text style={styles.checkIcon}>✅</Text>
        <Text style={styles.successTitle}>Pagamento Aprovado!</Text>
        <Text style={styles.successText}>
          Sua compra foi finalizada com sucesso.
        </Text>
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => navigation.navigate("Catálogo")}
        >
          <Text style={styles.homeButtonText}>VOLTAR AO CATÁLOGO</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>Resumo do Pedido</Text>
      <View style={styles.summaryBox}>
        {cart.map((item) => (
          <View key={item.id} style={styles.summaryItem}>
            <Text style={styles.summaryText}>
              {item.quantity}x {item.name}
            </Text>
            <Text style={styles.summaryPrice}>
              R$ {(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>TOTAL A PAGAR:</Text>
          <Text style={styles.totalValue}>R$ {totalPrice.toFixed(2)}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Forma de Pagamento</Text>

      <TouchableOpacity
        style={[
          styles.payOption,
          paymentMethod === "PIX" && styles.payOptionSelected,
        ]}
        onPress={() => setPaymentMethod("PIX")}
      >
        <Text style={styles.payOptionText}>💠 Pagamento via PIX</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.payOption,
          paymentMethod === "CARTAO" && styles.payOptionSelected,
        ]}
        onPress={() => setPaymentMethod("CARTAO")}
      >
        <Text style={styles.payOptionText}>💳 Cartão de Crédito</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
        <Text style={styles.finishButtonText}>FINALIZAR COMPRA</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050505", padding: 15 },
  sectionTitle: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    marginTop: 10,
  },
  summaryBox: {
    backgroundColor: "#141414",
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#222",
    marginBottom: 20,
  },
  summaryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  summaryText: { color: "#E0E0E0", fontSize: 14 },
  summaryPrice: { color: "#BC3B3B", fontSize: 14, fontWeight: "bold" },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderColor: "#333",
  },
  totalLabel: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
  totalValue: { color: "#2ecc71", fontSize: 18, fontWeight: "bold" },
  payOption: {
    backgroundColor: "#141414",
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333",
    marginBottom: 10,
  },
  payOptionSelected: { borderColor: "#BC3B3B", backgroundColor: "#2a0a0a" },
  payOptionText: { color: "#FFF", fontSize: 16, fontWeight: "500" },
  finishButton: {
    backgroundColor: "#BC3B3B",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },
  finishButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 1,
  },
  // Estilos da Tela de Sucesso
  successContainer: {
    flex: 1,
    backgroundColor: "#050505",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  checkIcon: { fontSize: 80, marginBottom: 20 },
  successTitle: {
    color: "#2ecc71",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  successText: {
    color: "#A0A0A0",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 40,
  },
  homeButton: {
    backgroundColor: "#333",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  homeButtonText: { color: "#FFF", fontWeight: "bold", fontSize: 14 },
});
