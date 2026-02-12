import NotificationService from "../utils/NotificationService";
import { postData, getData, deleteData, updateData } from "../api/actions";

import {
  POSTDataParamsIF,
  GETDataActionParams,
  DELETEDataParamsIF,
  UPDATEDataParamsIF
} from "../type/dataType";

import { useMutation, useQuery } from "@tanstack/react-query";

const { notifyError } = NotificationService();

export const usePostData = <T = any>(
  successHandler?: (data?: T | any) => void
) => {
  return useMutation({
    mutationFn: async ({ endPoint, data, isJSONPayload,params }: POSTDataParamsIF) => {
      try {
        const response = await postData({ endPoint, data, isJSONPayload,params });
        successHandler?.(response.data);
        return response.data;
      } catch (error) {
        notifyError((error as Error).message);
        console.log("Final Recieved Error", error);
        return false;
      }
    },
  });
};

export const useGetData = ({
  endPoint,
  key,
  params,
  successHandler,
  enabled = true,
}: GETDataActionParams) => {
  return useQuery({
    queryKey: key,
    queryFn: async () => {
      try {
        const { data } = await getData({ endPoint, params });
        successHandler?.(data.data, data.pagy);
        return data;
      } catch (error) {
        notifyError((error as Error).toString());
      }
    },
    refetchOnWindowFocus: false,
    enabled: enabled,
  });
};

export const useDeleteData = <T = any>(
  successHandler?: (data?: T | any) => void
) => {
  return useMutation({
    mutationFn: async ({ endPoint, data }: DELETEDataParamsIF) => {
      try {
        const response = await deleteData({ endPoint, data });
        successHandler?.(response.data);
        return response.data;
      } catch (error) {
        notifyError((error as Error).message);
        return false;
      }
    },
  });
};


export const useUpdateData = <T = any>(
  successHandler?: (data?: T | any) => void
) => {
  return useMutation({
    mutationFn: async ({
      endPoint,
      data,
      isJSONPayload,
      method,
    }: UPDATEDataParamsIF) => {
      try {
        const response = await updateData({
          endPoint,
          data,
          isJSONPayload,
          method,
        });
        successHandler?.(response.data);
        return response.data;
      } catch (error) {
        notifyError((error as Error).message);
        return false;
      }
    },
  });
};
