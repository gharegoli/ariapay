import axios from "axios";
import { baseApi } from "./config";

const get = async (url, params = {}) => {
  try {
    const { status, data } = await axios.get(baseApi + url, {
      params,
    });

    return {
      status,
      data,
    };
  } catch (err) {
    return {
      status: 500,
      data: null,
    };
  }
};

const serverFetcher = { get };

export default serverFetcher;
