import { getCookie } from "../useCookie";

export const domainAddress = "https://www.ariapay.me";
export const baseApi = `${domainAddress}/wp-json/next/v1/`;

export const headers = {
  headers: {
    Accept: "application/json",
    "Content-type": "application/json",
    authorization: "Bearer " + getCookie("token"),
  },
};

export const headerUploadFile = {
  headers: {
    Accept: "application/json",
    "Content-type": "multipart/form-data",
    authorization: "Bearer " + getCookie("token"),
  },
};
