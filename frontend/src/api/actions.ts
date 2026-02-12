import axiosInstance from "./axios";

import {
    ApiError,
    DELETEDataParamsIF,
    GETDataActionParams,
    // GETDataParamsIF,
    POSTDataParamsIF,
    UPDATEDataParamsIF,
  } from "../type/dataType";
  import { AxiosError } from "axios";


  const createParamsString = (params:any) => {
    if (!params) return "";
  
    let appendParams = "";
  
    params.forEach((param, index) => {
      if (!param) return;
  
      if (index === 0) {
        appendParams += `?${param.name}=${param.value}`;
      } else {
        appendParams += `&${param.name}=${param.value}`;
      }
    });
    return appendParams;
  };

  export const postData = async ({
    endPoint,
    data,
    isJSONPayload = false,
    params
  }: POSTDataParamsIF) => {
    try {
      const appendparams = createParamsString(params);
      const response = await axiosInstance.post(`${endPoint}${appendparams}`, data, {
        ...(isJSONPayload && {
          headers: {
            "Content-Type": "application/json",
          },
        }),
      });
      console.log('Server Response: ',response);
      return response;
    } catch (error) {
        console.log('This is Error: ',error);
      throw Error(
        (error as AxiosError<ApiError>)?.response?.data?.message ??
          "Something went wrong!"
      );
    }
  };

  

  export const getData = async ({ endPoint, params }: any) => {
    try {
      const appendparams = createParamsString(params);
      return await axiosInstance.get(`${endPoint}${appendparams}`);
    } catch (error) {
      throw Error(
        (error as AxiosError<ApiError>)?.response?.data?.message ??
          "Something went wrong!"
      );
    }
  };

  export const deleteData = async ({ endPoint, data }: DELETEDataParamsIF) => {
    try {
      const response = await axiosInstance.delete(endPoint, {
        data,
      });
      return response;
    } catch (error) {
      throw Error(
        (error as AxiosError<ApiError>)?.response?.data?.message ??
          "Something went wrong!"
      );
    }
  };

  export const updateData = async ({
    endPoint,
    data,
    isJSONPayload = false,
    method = "put",
  }: UPDATEDataParamsIF) => {
    try {
      const response = await axiosInstance[method](endPoint, data, {
        ...(isJSONPayload && {
          headers: {
            "Content-Type": "application/json",
          },
        }),
      });
      return response;
    } catch (error) {
      throw Error(
        (error as AxiosError<ApiError>)?.response?.data?.message ??
          "Something went wrong!"
      );
    }
  };