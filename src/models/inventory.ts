import { ImageSourcePropType } from "react-native";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: ImageSourcePropType;
}

export const INVENTORY: Product[] = [
  {
    id: "1",
    name: "Wooting 60HE",
    description: "Teclado Hall Effect",
    price: 1599.0,
    stock: 5,
    image: require("../../assets/images/wooting.png"),
  },
  {
    id: "2",
    name: "Akko Mod 007",
    description: "Custom Keyboard",
    price: 890.0,
    stock: 3,
    image: require("../../assets/images/mod.png"),
  },
  {
    id: "3",
    name: "Ajazz AJ139",
    description: "Mouse Superlight",
    price: 299.0,
    stock: 10,
    image: require("../../assets/images/ajazz aj139.png"),
  },
  {
    id: "4",
    name: "Pulsar X2",
    description: "Wireless Gaming Mouse",
    price: 549.0,
    stock: 7,
    image: require("../../assets/images/pulsar.png"),
  },
  {
    id: "5",
    name: "8BitDo Ultimate",
    description: "Wuchang Edition",
    price: 350.0,
    stock: 12,
    image: require("../../assets/images/wuchang.png"),
  },
  {
    id: "6",
    name: "Attack Shark",
    description: "Sensor PAW3395",
    price: 240.0,
    stock: 15,
    image: require("../../assets/images/attack.png"),
  },
  {
    id: "7",
    name: "Akko Fun Pink",
    description: "Switch Linear",
    price: 450.0,
    stock: 4,
    image: require("../../assets/images/fun.png"),
  },
  {
    id: "8",
    name: "8BitDo Ultimate",
    description: "Evernight Edition",
    price: 280.0,
    stock: 20,
    image: require("../../assets/images/evernight.png"),
  },
  {
    id: "9",
    name: "8BitDo Ultimate",
    description: "Wukong Edition",
    price: 320.0,
    stock: 8,
    image: require("../../assets/images/wukong.png"),
  },
];
