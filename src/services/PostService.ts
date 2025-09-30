import axios from "axios";
import type { Posts } from "../types/posts";
import AllMainIp from "../MainApi/MainAPI";
import { data } from "react-router-dom";
import type { Post } from "../types/AddPost";


export const GetPostsData =  async () : Promise<Posts[]> => {

    const res = await axios.get<Posts[]>(`${AllMainIp.API_URL_IP}/posts`) ;

    return res.data ;

}


export const addPost = async (post: Post): Promise<Post> => {
    const res = await axios.post<Post>(`${AllMainIp.API_URL_IP}/posts`, post);
    return res.data;
  };

 

export const GetPostsById =  async (id:number) : Promise<Posts[]> => {

    const res = await axios.get<Posts[]>(`${AllMainIp.API_URL_IP}/posts/${id}`) ;

    return res.data ;

}