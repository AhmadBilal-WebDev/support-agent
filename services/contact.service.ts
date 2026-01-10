import axios from "axios";

export const contactService = {
  send: async (data: any) => {
    const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/contact`, data);
    return res.data;
  },
};
