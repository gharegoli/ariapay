import { useEffect, useState } from "react";
import MyModal from "../MyModal";
import { BeatLoader } from "react-spinners";
import OTPInput from "react-otp-input";
import styles from "./styles.module.css";
import classes from "hooks/classes";
import axios from "axios";
import { headers } from "hooks/useFetcher/config";
import handelErrors from "hooks/useFetcher/handelErrors";
import { useDispatch, useSelector } from "react-redux";
import { actionChangeLogin } from "reduxStates/SettingSite/actions";
import { setCookie } from "hooks/useCookie";
import useProfile from "hooks/apis/useProfile";

function ModalLogin() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ steep: "form", mobile: "" });
  const [otp, setOtp] = useState("");
  const { openLogin } = useSelector((state) => state?.setting);
  const dispatch = useDispatch();
  const { handelGetProfile } = useProfile();

  const handelSendCode = async (event) => {
    try {
      event.preventDefault();
      setLoading(true);

      const res = await axios.post(
        "https://panel.ariapay.me/api/wordpress-v2/auth/get-number",
        formData,
        headers
      );

      if (res?.status === 200) {
        setFormData((c) => ({ ...c, steep: "otp" }));
      }

      setLoading(false);
    } catch (err) {
      handelErrors(err?.response, "post");

      setLoading(false);
    }
  };

  useEffect(() => {
    const handelCheckOtp = async () => {
      try {
        setLoading(true);

        const res = await axios.post(
          "https://panel.ariapay.me/api/wordpress-v2/auth/check-code",
          { ...formData, code: otp }
        );

        if (res?.status === 200) {
          setCookie("token", res?.data?.token);
          handelGetProfile(res?.data?.token);
          dispatch(actionChangeLogin(false));
        }

        setLoading(false);
      } catch (err) {
        handelErrors(err?.response, "post");

        setLoading(false);
      }
    };

    if (otp?.length === 4) handelCheckOtp();
  }, [otp]);

  return (
    <MyModal
      open={openLogin}
      handelClose={() => dispatch(actionChangeLogin(false))}
      title={"ورود به آریاپی"}
      maxWidth="500px"
    >
      <p className="text-des dark:text-[#eee] text-sm mt-1.5 text-justify">
        جهت ثبت سفارش ابتدا باید وارد حساب کاربری خود شوید.
      </p>
      {formData?.steep === "form" && (
        <form onSubmit={handelSendCode} className="mx-auto mt-3">
          <label htmlFor="mobile" className="text-sm opacity-90 text-title">
            تلفن همراه
          </label>
          <input
            id="mobile"
            className="bg-themeColor dark:bg-transparent rounded-md h-[53px] w-full text-title px-5 outline-none mt-1.5 border-opacity-20 border border-solid border-[#888] dark:border-[#fdfdfd63] text-[15px] focus:border-opacity-50"
            placeholder="تلفن همراه خود را وارد نمایید"
            type="number"
            onChange={(event) =>
              setFormData((c) => ({ ...c, mobile: event?.target?.value }))
            }
            value={formData?.mobile}
          />
          <button
            disabled={formData?.mobile?.length !== 11}
            className={classes(
              "full-center bg-primary text-[#fff] rounded-lg w-[120px] h-[50px] mt-6 pb-0.5",
              formData?.mobile?.length === 11 ? "glass hover:opacity-90" : ""
            )}
          >
            {loading ? <BeatLoader color="#fff" size={8} /> : "ورود"}
          </button>
        </form>
      )}
      {formData?.steep === "otp" && (
        <div className={styles?.divOtp}>
          <OTPInput
            value={otp}
            onChange={setOtp}
            numInputs={4}
            renderInput={(props) => <input {...props} />}
            shouldAutoFocus={true}
            inputType="number"
          />
          <button className="full-center bg-primary text-[#fff] rounded-lg w-full h-[50px] mt-6 glass hover:opacity-90 text-sm">
            {loading ? <BeatLoader color="#fff" size={8} /> : "تایید موبایل"}
          </button>
          <button
            className="dark:text-[#fff] text-[#333] text-[13px] mt-3 mr-1 hover:opacity-90"
            onClick={() => setFormData((c) => ({ ...c, steep: "form" }))}
          >
            شماره موبایل خود را اشتباه وارد کرده اید؟{" "}
            <span className="font-semibold dark:text-[#fff] text-[#333] mr-0.5">
              تغیر شماره موبایل
            </span>
          </button>
        </div>
      )}
    </MyModal>
  );
}

export default ModalLogin;
