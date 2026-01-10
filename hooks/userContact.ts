import zilan from "@/public/icons/Zilan.jpg";
import client from "@/public/icons/client.png";
import { StaticImageData } from "next/image";
import img1 from "@/public/icons/img1.jpg";
import img2 from "@/public/icons/img2.jpg";
import img3 from "@/public/icons/img3.jpg";
import img4 from "@/public/icons/img4.jpg";

export interface User {
  id: number;
  name: string;
  icon: StaticImageData | string;
  online: boolean;
  lastMessage: string;
  lastMessageTime: string;
}

export const contactUserChat: User[] = [
  {
    id: 0,
    name: "Zilan",
    icon: zilan,
    online: true,
    lastMessage: "Hello how are you!, i hope are you fine!",
    lastMessageTime: "10:15 AM",
  },
  {
    id: 1,
    name: "Client",
    icon: client,
    online: false,
    lastMessage: "See you soon to you",
    lastMessageTime: "09:45 AM",
  },
  {
    id: 2,
    name: "Zilan",
    icon: zilan,
    online: false,
    lastMessage: "See you soon and try again",
    lastMessageTime: "09:45 AM",
  },
  {
    id: 3,
    name: "Client",
    icon: client,
    online: false,
    lastMessage: "See you soon and best again!",
    lastMessageTime: "09:45 AM",
  },
  {
    id: 4,
    name: "Zilan",
    icon: zilan,
    online: true,
    lastMessage: "See you soon tommorow!",
    lastMessageTime: "09:45 AM",
  },
  {
    id: 5,
    name: "Client",
    icon: client,
    online: false,
    lastMessage: "See you soon",
    lastMessageTime: "09:45 AM",
  },
  {
    id: 6,
    name: "Zilan",
    icon: zilan,
    online: false,
    lastMessage: "See you soon",
    lastMessageTime: "09:45 AM",
  },
  {
    id: 7,
    name: "Client",
    icon: client,
    online: false,
    lastMessage: "See you soon",
    lastMessageTime: "09:45 AM",
  },
  {
    id: 8,
    name: "Zilan",
    icon: zilan,
    online: false,
    lastMessage: "See you soon",
    lastMessageTime: "09:45 AM",
  },
  {
    id: 9,
    name: "Client",
    icon: client,
    online: false,
    lastMessage: "See you soon",
    lastMessageTime: "09:45 AM",
  },
];

export const img = [img1, img2, img3, img4];
