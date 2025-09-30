import axios from "axios";
import AllMainIp from "../MainApi/MainAPI";
import type { APIUSER, UserApiResponse } from "../types/ApiUser";
 

const User_API = AllMainIp.API_URL_IP  ;

 
export const getApiUsers = async ({
        pageNumber, pageSize, field, direction, search
    } : APIUSER): Promise<UserApiResponse> => { const res = await axios.get<UserApiResponse>(`${User_API}`, {
        params: {
          pageNumber,
          pageSize,
          field,
          direction,
          search
        }
      });
    
      return res.data;

}