import type { AxiosRequestConfig } from "axios";
import apiClient from "@/common/lib/axios/client";

export type RequestConfig = Omit<
  AxiosRequestConfig,
  "url" | "method" | "data"
>;

export async function getRequest<T>(
  url: string,
  config?: RequestConfig,
): Promise<T> {
  const response = await apiClient.get<T>(url, config);
  return response.data;
}


export async function postRequest<T, D>(
  url: string,
  data: D,
  config?: RequestConfig,
): Promise<T> {
  const response = await apiClient.post<T>(url, data, config);
  return response.data;
}


export async function putRequest<T, D>(
  url: string,
  data: D,
  config?: RequestConfig,
): Promise<T> {
  const response = await apiClient.put<T>(url, data, config);
  return response.data;
}


export async function patchRequest<T, D>(
  url: string,
  data: D,
  config?: RequestConfig,
): Promise<T> {
  const response = await apiClient.patch<T>(url, data, config);
  return response.data;
}


export async function deleteRequest<T = void>(
  url: string,
  config?: RequestConfig,
): Promise<T> {
  const response = await apiClient.delete<T>(url, config);
  return response.data;
}


export async function uploadRequest<T>(
  url: string,
  formData: FormData,
  config?: RequestConfig,
): Promise<T> {
  const response = await apiClient.post<T>(url, formData, config);
  return response.data;
}