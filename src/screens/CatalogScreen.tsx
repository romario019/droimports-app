import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { INVENTORY } from "../models/inventory";
import { CartContext } from "../contexts/CartContext";

const { width } = Dimensions.get("window");
const screenWidth = width > 1000 ? 1000 : width;
// Diminuímos o espaço "vazio" da tela para dar mais largura real aos produtos
const cardWidth = (screenWidth - 24) / 3;

export default function CatalogScreen() {
  const navigation = useNavigation<any>();
  const { addToCart, cart } = useContext(CartContext);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <View style={styles.background}>
      <View style={styles.container}>
        <FlatList
          data={INVENTORY}
          keyExtractor={(item) => item.id}
          numColumns={3}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          // Adiciona um espaço extra no final da lista para o último item não ficar escondido atrás do botão
          contentContainerStyle={{ paddingBottom: 80 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.imageContainer}>
                <Image
                  source={item.image}
                  style={styles.productImage}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={styles.price}>R$ {item.price.toFixed(2)}</Text>
              </View>

              <TouchableOpacity
                style={styles.addButton}
                onPress={() => addToCart(item)}
              >
                <Text style={styles.buttonText}>COMPRAR</Text>
              </TouchableOpacity>
            </View>
          )}
        />

        {/* Envolvemos o botão em um View com paddingBottom para fugir da barra do Android */}
        {totalItems > 0 && (
          <View style={styles.cartButtonWrapper}>
            <TouchableOpacity
              style={styles.cartButton}
              onPress={() => navigation.navigate("Carrinho")}
            >
              <Text style={styles.cartButtonText}>
                VER CARRINHO ({totalItems})
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: "#050505", alignItems: "center" },
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 1000,
    paddingHorizontal: 6,
    paddingTop: 10,
  },
  row: { justifyContent: "space-between", marginBottom: 10 },
  card: {
    backgroundColor: "#141414",
    width: cardWidth,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#222",
    padding: 6, // Reduzido para dar mais espaço à imagem
    justifyContent: "space-between",
    minHeight: 165,
  },
  imageContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    padding: 2,
    height: 70, // Altura cravada para a imagem ficar bem visível no celular
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  productImage: { width: "90%", height: "90%" },
  info: { alignItems: "flex-start", marginBottom: 5 },
  title: {
    fontSize: 11,
    fontWeight: "600",
    color: "#E0E0E0",
    height: 32,
    lineHeight: 16,
  },
  price: { fontSize: 13, color: "#BC3B3B", fontWeight: "bold", marginTop: 2 },
  addButton: {
    backgroundColor: "#BC3B3B",
    width: "100%",
    paddingVertical: 6,
    borderRadius: 4,
    alignItems: "center",
  },
  buttonText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 10 },

  // A mágica para corrigir o bug da sobreposição no Android
  cartButtonWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 10,
    paddingBottom: 25, // Empurra o botão para cima, fugindo dos botões nativos de voltar/home
    backgroundColor: "transparent",
  },
  cartButton: {
    backgroundColor: "#BC3B3B",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    elevation: 5, // Dá uma sombrinha no botão para destacar
  },
  cartButtonText: { color: "#FFFFFF", fontSize: 15, fontWeight: "bold" },
});
