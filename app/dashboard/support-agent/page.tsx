// "use client";

// import { useState } from "react";
// import SelectUser from "@/components/Dashboard/SelectUserChat";
// import SelectMessage from "../ChatMessages";
// import { contactUserChat, User } from "@/hooks/userContact";
// import SelectUserChat from "@/components/Dashboard/SelectUserChat";
// import ChatMessages from "../ChatMessages";

// export default function BookingsPage() {
//   const [selectedUser, setSelectedUser] = useState<User | null>(null);

//   return (
//     <div className="py-3 space-y-6">
//       <div className="w-full flex space-x-1">
//         <div className="flex flex-row p-[20px] max-h-[875px] w-[354px] bg-[#FFFFFF] border-[1px] border-[#E2E8F0] rounded-[12px]">
//           <SelectUserChat
//             users={contactUserChat}
//             selectedUser={selectedUser}
//             onSelectUser={setSelectedUser}
//           />
//         </div>
//         <div className="h-[calc(100vh-88px)] w-full">
//           <ChatMessages selectedUser={selectedUser} />
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import SelectUserChat from "@/components/Dashboard/SelectUserChat";
import ChatMessages from "../ChatMessages";
import { contactUserChat, User } from "@/hooks/userContact";
import { X } from "lucide-react";

export default function BookingsPage() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  return (
    <div className="py-3">
      <div className="w-full flex flex-col md:flex-row md:gap-3">
        {/* 👥 User List */}
        <div
          className={`
            p-4 bg-white border border-[#E2E8F0] rounded-[12px]
            w-full md:w-[354px]
            ${selectedUser ? "hidden md:flex" : "flex"}
          `}
        >
          <SelectUserChat
            users={contactUserChat}
            selectedUser={selectedUser}
            onSelectUser={setSelectedUser}
          />
        </div>

        {/* 💬 Chat Section */}
        <div
          className={`
            relative rounded-[12px]
            w-full h-[calc(100vh-88px)]
            ${!selectedUser ? "hidden md:block" : "block"}
          `}
        >
          {selectedUser && (
            <button
              onClick={() => setSelectedUser(null)}
              className="md:hidden absolute -top-3 -left-3 z-50
                         w-9 h-9 rounded-full bg-gray-100
                         flex items-center justify-center
                         hover:bg-gray-200"
            >
              <X size={20} />
            </button>
          )}

          <ChatMessages selectedUser={selectedUser} />
        </div>
      </div>
    </div>
  );
}
