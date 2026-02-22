import axiosClient from "../../../service/axios";
import { CHAT_URL } from "./chat.endpoints";

const fetchChat = async (title, dispatch, order_id) => {
  try {
    const response = await axiosClient.get(`${CHAT_URL}/${title}/${dispatch}/${order_id}`);
    // console.log("API Response:", response.data); 
  } catch (error) {
    return error;
  }
};

const postChat = async () => {
  try{
    const response = await axiosClient.post(CHAT_URL);
    // console.log("API Response:", response.data); 
  } catch(error){
    return error;
  }
};

const AdminService = {
  fetchChat,
  postChat
};

export default AdminService;
