import type { User } from "./user"

export interface APIUSER {
    pageNumber: number,
    pageSize: number,
    field: string | number,
    direction: string,
    search: string
}

export interface UserApiResponse {
     data : User[],
     
}
