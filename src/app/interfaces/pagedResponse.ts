import { ResponseApi } from "./response-api";


export interface PagedResponse<T> extends ResponseApi<T> {
    pageNumber: number,
    pageSize: number,
    totalRecords: number,
  }