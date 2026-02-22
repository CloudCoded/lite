import { somethingWentWrongToast } from "../../../components/NotificationToast";
import { GET_CHAT, POST_CHAT } from "../../types";
import AdminService from "../services/chat.service";

export const loadChat = () => async (dispatch) => {
    try {
      const response = await AdminService.fetchChat();
  
      dispatch({
        type: GET_CHAT,
        payload: response?.data,
      });
  
      return response;
    } catch (error) {
      somethingWentWrongToast();
    }
  };

export const sendChat = () => async (dispatch) => {
  try{
    const response = await AdminService.postChat();

    dispatch({
      type: POST_CHAT,
      payload: response.data
    });
  } catch(error){
    somethingWentWrongToast();
  }
};