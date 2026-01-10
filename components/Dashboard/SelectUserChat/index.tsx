"use client";

import { contactUserChat, User } from "@/hooks/userContact";
import { SearchIcon } from "lucide-react";
import Image from "next/image";

interface SelectUserChatProps {
  users: User[];
  selectedUser: User | null;
  onSelectUser: (user: User) => void;
}

export default function SelectUserChat({
  users,
  selectedUser,
  onSelectUser,
}: SelectUserChatProps) {
  return (
    <div>
      <div className="relative flex items-center">
        {/* <div>
              <SearchIcon className="absolute top-2 text-[#767676] h-[17.27px] w-[16.89px]" />
            </div> */}
        <input
          type="search"
          placeholder="Search or start new chart"
          className="bg-[#E2E8F0] rounded-[12px] font-Roboto text-[14px] px-[10px] w-[258px] h-[35px] flex flex-row gap-[12px]"
        />
      </div>

      <div className="flex justify-start gap-3 py-2">
        <div className="">
          <button className="">
            <p className="font-Robot font-bold text-[14px] leading-[14px] tracking-normal text-[#10B77F]">
              ALL CHATS
            </p>
          </button>
        </div>
        <div className="">
          <button className="">
            <p className="font-Robot font-bold text-[14px] leading-[14px] tracking-normal text-[#BEBEBE]">
              PRIVATE
            </p>
          </button>
        </div>
      </div>

      <div className="w-full space-y-1 h-[63vh] overflow-y-auto scrollbar-thin">
        {users.map((items, index) => {
          return (
            <div
              key={index}
              onClick={() => onSelectUser(items)}
              className={`w-[314px] max-h-[60px] py-[5px] px-[20px] rounded-[12px] flex flex-row gap-[12px] items-center ${
                selectedUser?.id === index ? "bg-[#A19F9F33]" : "bg-white"
              }`}
            >
              <div className="relative">
                <Image
                  src={items.icon}
                  alt="user img"
                  className="w-[50px] h-[50px] mt-[5px] rounded-full"
                />
                {items.online ? (
                  <p className="w-[8px] h-[8px] bg-[#10B77F] rounded-full border-[1.5px] border-[#F1F4F7] absolute left-[38px] top-[45px]"></p>
                ) : (
                  ""
                )}
              </div>

              <div className="space-y-1 w-[212px]">
                <div className="flex flex-row justify-between w-full items-center">
                  <p className="font-bold text-[16px] leading-[14px] tracking-normal text-[#000000]">
                    {items.name}
                  </p>
                  <p className="font-roboto font-medium text-[11px] text-[#727272]">
                    {items.lastMessageTime}
                  </p>
                </div>

                <p className="font-roboto font-normal text-[14px] text-[#8A8A8A] leading-[14px] tracking-[0]">
                  {items.lastMessage.length > 33
                    ? items.lastMessage.slice(0, 33) + "..."
                    : items.lastMessage}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
