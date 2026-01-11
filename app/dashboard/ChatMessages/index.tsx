"use client";

import { img, User } from "@/hooks/userContact";
import Image from "next/image";
import sendIcon from "@/public/icons/send.png";
import fileAttach from "@/public/icons/fileattach.png";
import { MdBlockFlipped } from "react-icons/md";
import { AiOutlineDislike } from "react-icons/ai";
import { RiDeleteBinLine } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
import { BsEmojiSmile } from "react-icons/bs";
import docuIcon from "@/public/icons/duc-icon.png";
import replyIcon from "@/public/icons/reply-icon.png";
import quickIcon from "@/public/icons/quick-icon.png";
import { useState } from "react";

interface ChatMessagesProps {
  selectedUser: User | null;
}

const buttons = [
  {
    icon: replyIcon,
    text: "Reply",
  },
  {
    icon: docuIcon,
    text: "Document",
  },
  {
    icon: quickIcon,
    text: "Reply",
  },
];

export default function ChatMessages({ selectedUser }: ChatMessagesProps) {
  const [input, setInput] = useState<string>("");
  const [showInfo, setShowInfo] = useState<boolean>(false);
  const [userMessages, setUserMessages] = useState<{
    [userId: string]: string[];
  }>({});
  const [userMessageTimes, setUserMessageTimes] = useState<{
    [userId: string]: string[];
  }>({});
  if (!selectedUser) {
    return (
      <p className="h-[calc(100vh-88px)] flex justify-center items-center">
        Select a user to see messages
      </p>
    );
  }
  const messages = userMessages[selectedUser.id] || [];
  const messageTimes = userMessageTimes[selectedUser.id] || [];

  const handleSend = (): void => {
    if (!selectedUser || input.trim() === "") return;
    const time = new Date();
    const timing = time.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setUserMessages((prev) => ({
      ...prev,
      [selectedUser.id]: [...(prev[selectedUser.id] || []), input],
    }));

    setUserMessageTimes((prev) => ({
      ...prev,
      [selectedUser.id]: [...(prev[selectedUser.id] || []), timing],
    }));
    setInput("");
  };

  return (
    <div className="flex overflow-y-auto  flex-col justify-between h-full">
      <div className="flex flow-row shrink-0  items-center bg-[#FFFFFF] rounded-[12px] p-[10px] w-full max-h-[70px] justify-between border-[1px] border-[#E2E8F0]">
        <div
          className="flex items-center gap-2 hover:cursor-pointer"
          onClick={() => setShowInfo(!showInfo)}
        >
          <Image
            src={selectedUser.icon}
            alt="user img"
            className="w-[50px] h-[50px] rounded-full"
          />

          <div>
            <p className="font-roboto font-bold text-[16px] leading-[16px]">
              {selectedUser.name}
            </p>

            <p className="w-[36px] h-[14px] font-roboto font-medium text-[12px] text-[#B9BEC3]">
              {selectedUser.online ? <span>Online</span> : <span>Offline</span>}
            </p>
          </div>
        </div>

        <div className="h-[42px] w-[42px] bg-[#10B77F33] relative rounded-full">
          <div className="w-[5.74px] h-[5.74px] bg-[#10B77F] rounded-full absolute top-[18.13px] left-[9.86px]"></div>
          <div className="w-[5.74px] h-[5.74px] bg-[#10B77F] rounded-full absolute top-[18.13px] left-[18.13px]"></div>
          <div className="w-[5.74px] h-[5.74px] bg-[#10B77F] rounded-full absolute top-[18.13px] left-[26.4px]"></div>
        </div>
      </div>

      <div className="flex overflow-y-auto py-[2px] h-[calc(100vh-19rem)] flex-col gap-3 pl-[2px]">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className="flex flex-col w-[180px] rounded-[12px] border-[1px] border-[#E2E8F0] p-[10px] bg-[#FFFFFF] break-words"
          >
            <p className="font-roboto font-normal text-[14px] text-[#000000] break-words">
              {msg}
            </p>
            <span className="font-roboto font-medium text-[6px] leading-[100%] text-[#727272] self-end">
              {messageTimes[idx]}
            </span>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        {buttons.map((items, index) => {
          return (
            <div className="flex justify-center items-center gap-1 w-full h-[44px] rounded-[12px] px-[20px] py-[10px] bg-[#10B77F1A]">
              <Image
                className="text-[#10B77F] h-[15.57px] w-[18.07px]"
                src={items.icon}
                alt="Img"
              />
              <button key={index} className="">
                <p className="font-roboto font-normal text-[14px] text-[#000000]">
                  {items.text}
                </p>
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex shrink-0  items-center justify-between gap-1 w-full max-h-[52px] relative">
        <button className="">
          <BsEmojiSmile className="text-[#78787C] h-[24px] w-[24px] absolute top-[15px] left-[15px]" />
        </button>
        <input
          type="text"
          placeholder="Type a message"
          className="h-[52px] w-full rounded-[30px] border-[1px] border-[#AEAEAE66] pl-[50px] p-[10px] 
                 placeholder:font-normal text-[14px] font-roboto text-[#78787C]"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button className="">
          <Image
            src={fileAttach}
            alt="sendIcon"
            className="h-[20.85px] w-[20.85px] absolute top-[14px] left-[550.01px]"
          />
        </button>

        <div className="flex flex-row justify-center items-center w-[50px] h-[50px] rounded-[50px] p-[2px] gap-[10px] bg-[#10B77F]">
          <button onClick={handleSend}>
            <Image
              src={sendIcon}
              alt="sendIcon"
              className="h-[20px] w-[20px] text-[#FFFFFF]"
            />
          </button>
        </div>
      </div>

      {showInfo && (
        <div className="flex flex-col fixed w-[281px] max-h-[90vh] p-[15px] rounded-[12px] bg-[#FFFFFF] border-[1px] border-[#E2E8F0] overflow-y-auto">
          <div className="flex flex-row justify-start items-center gap-[15px] w-full h-[16px]">
            <button onClick={() => setShowInfo(false)}>
              <IoCloseSharp className="text-[20px] text-[#BEBEBE]" />
            </button>

            <p className="font-roboto font-bold text-[14px] text-[#000000]">
              Contact info
            </p>
          </div>

          <div className="flex flex-col items-center mt-[50px]">
            <Image
              className="w-[100px] h-[100px] rounded-full"
              src={selectedUser.icon}
              alt="user img"
            />
            <p className="font-roboto font-bold text-[22px] w-[50px] mt-2">
              {selectedUser.name}
            </p>
            <div className="font-roboto font-bold text-[22px]">
              {selectedUser.online ? (
                <p className="w-[35px] text-center font-roboto font-medium text-[12px] text-[#B9BEC3]">
                  Online
                </p>
              ) : (
                <p className="w-[35px] font-roboto font-medium text-[12px] text-[#B9BEC3]">
                  Offline
                </p>
              )}
            </div>
          </div>

          <div className="w-[251px] mt-2">
            <p className="font-roboto font-bold text-[14px] text-[#000000]">
              About
            </p>
            <p className="font-roboto font-normal text-[14px] text-[#A1A1A1]">
              Hello My name is {selectedUser.name}...
            </p>
          </div>

          <div className="mt-3">
            <p className="font-roboto font-bold text-[14px] text-[#000000]">
              Media,links and doc
            </p>
            <div className="flex justify-center gap-1 mt-1 ">
              {img.map((items, index) => (
                <div key={index}>
                  <Image
                    src={items}
                    alt=""
                    className="h-[60px] w-[60px] rounded-[5px]"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between sm:mt-[5px] md:mt-[12px]  ">
            <p className="font-bold font-roboto text-[14px] text-[#000000]">
              Mute notification
            </p>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-[37px] h-[18px] bg-gray-300 rounded-[32px] peer peer-checked:bg-green-500 transition"></div>
              <div className="absolute left-1 top-[3px] w-4 h-4 bg-[#F1F1F1] rounded-full transition peer-checked:translate-x-3"></div>
            </label>
          </div>

          <div className="mt-[3px]">
            <p className="font-bold text-[14px] font-roboto text-[#000000]">
              Disappearing message
            </p>
            <p className="text-[#A1A1A1] font-roboto text-[14px] font-normal mt-[3px]">
              off
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-[4px] mt-5">
              <MdBlockFlipped className="text-[#CC3169]" />
              <button className="font-roboto font-bold text-[14px] text-[#CC3169]">
                Block {selectedUser.name}
              </button>
            </div>

            <div className="flex items-center gap-[4px]">
              <AiOutlineDislike className="text-[#CC3169]" />
              <button className="font-roboto font-bold text-[14px] text-[#CC3169]">
                Report {selectedUser.name}
              </button>
            </div>

            <div className="flex items-center gap-[4px]">
              <RiDeleteBinLine className="text-[#CC3169]" />
              <button className="font-roboto font-bold text-[14px] text-[#CC3169]">
                Delete Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
