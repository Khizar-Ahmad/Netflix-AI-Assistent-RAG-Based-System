export interface UserIF {
  id?: number;
  name: string;
  email: string;
  // phone?: string;
  // address?: string;
  // photo?: string;
}

export interface POSTDataParamsIF {
  endPoint: string;
  data?: any;
  isJSONPayload?: boolean;
  params?:any
}

export interface GETDataActionParams{
  endPoint: string;
  successHandler?: (data: any, pagi?: any) => void;
  key: [string, ...Array<any>];
  params?: {
    name: string;
    value: any;
  }[];
  enabled?: boolean;
}

export interface ApiError {
  message: string;
  code: number;
}

export interface DELETEDataParamsIF {
  endPoint: string;
  data?: any;
}

export interface UPDATEDataParamsIF {
  endPoint: string;
  data: { [key: string]: any };
  isJSONPayload?: boolean;
  method?: "put" | "patch";
}
