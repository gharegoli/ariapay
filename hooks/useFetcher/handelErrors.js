import { Error, Success } from "hooks/Toast";
import handelTextError from "./handelTextError";

const handelErrors = (res, type = "get", validationErrors = true) => {
  switch (res?.status) {
    case 200:
      if (type === "delete" || type === "post") {
        let msg = "";
        if (
          Array.isArray(res?.data?.message) ||
          Array.isArray(res?.data?.error) ||
          Array.isArray(res?.data?.errors || res?.data?.message)
        ) {
          msg = (
            res?.data?.error ||
            res?.data?.errors ||
            res?.data?.message
          )?.join("\n");
        } else {
          msg = res?.data?.error || res?.data?.errors || res?.data?.message;
        }
        Success(msg);
      }

      return res;

    case 201:
      if (type === "delete" || type === "post") {
        let msg = "";
        if (
          Array.isArray(res?.data?.message) ||
          Array.isArray(res?.data?.error) ||
          Array.isArray(res?.data?.errors || res?.data?.message)
        ) {
          msg = (
            res?.data?.error ||
            res?.data?.errors ||
            res?.data?.message
          )?.join("\n");
        } else {
          msg = res?.data?.error || res?.data?.errors || res?.data?.message;
        }
        Success(msg);
      }

      return res;
    case 403:
      return res;
    case 401:
      return res;

    case 422:
      if (validationErrors)
        if (
          Array.isArray(res?.data?.message) ||
          Array.isArray(res?.data?.error) ||
          Array.isArray(res?.data?.errors || res?.data?.message)
        ) {
          handelTextError(
            res?.data?.error || res?.data?.errors || res?.data?.message
          );
        } else if (
          typeof (
            res?.data?.error ||
            res?.data?.errors ||
            res?.data?.message
          ) === "string"
        ) {
          Error(res?.data?.error || res?.data?.errors || res?.data?.message);
        }

      return res;
    case 400:
      // handelResetProfile();

      if (validationErrors)
        if (
          Array.isArray(res?.data?.message) ||
          Array.isArray(res?.data?.error) ||
          Array.isArray(res?.data?.errors || res?.data?.message)
        ) {
          handelTextError(
            res?.data?.error || res?.data?.errors || res?.data?.message
          );
        } else if (
          typeof (
            res?.data?.error ||
            res?.data?.errors ||
            res?.data?.message
          ) === "string"
        ) {
          Error(res?.data?.error || res?.data?.errors || res?.data?.message);
        }

      return res;
    default:
      break;
  }
};

export default handelErrors;
