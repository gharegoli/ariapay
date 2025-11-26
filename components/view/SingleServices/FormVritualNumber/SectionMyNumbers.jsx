import axios from "axios";
import useProfile from "hooks/apis/useProfile";
import copyToClipboard from "hooks/Clipboard";
import { Success } from "hooks/Toast";
import { getCookie } from "hooks/useCookie";
import handelErrors from "hooks/useFetcher/handelErrors";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { ScaleLoader } from "react-spinners";
import { setUserData } from "reduxStates/Profile/actions";

const IconAngle = dynamic(
  () => import("components/view/SingleServices/icons/IconAngle.svg"),
  { ssr: false }
);

function SectionMyNumbers({ getAngle }) {
  const [list, setList] = useState([]);
  const { userData } = useProfile();
  const [loadingCancel, setLoadingCancel] = useState(null);
  const dispatch = useDispatch();

  const handleGetResent = async () => {
    try {
      const res = await axios.post(
        `https://panel.ariapay.me/api/wordpress-v2/virtual-number/recent-orders?getAngle=${getAngle}`,
        {},
        {
          headers: {
            Accept: "application/json",
            "Content-type": "application/json",
            authorization: "Bearer " + getCookie("token"),
          },
        }
      );

      if (res?.status === 200) {
        setList(res?.data);
      } else {
        handelErrors(res);
      }
    } catch (err) {
      if (err?.response?.status === 400) {
        dispatch(setUserData(null));
        setList([]);
      } else {
        handelErrors(err?.response);
      }
    }
  };

  useEffect(() => {
    if (userData) {
      let interval = setInterval(() => {
        handleGetResent();
      }, 10000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [userData]);

  useEffect(() => {
    if (userData) {
      handleGetResent();
    }
  }, [getAngle]);

  const handelCancel = async (id) => {
    try {
      setLoadingCancel(id);

      const res = await axios.get(
        `https://panel.ariapay.me/api/wordpress-v2/virtual-number/ban-number?id=${id}`,
        {
          headers: {
            Accept: "application/json",
            "Content-type": "application/json",
            authorization: "Bearer " + getCookie("token"),
          },
        }
      );

      if (res?.status === 200) {
        handleGetResent();
      } else {
        handelErrors(res);
      }
    } catch (err) {
      handelErrors(err?.response);
    }
    setLoadingCancel(null);
  };

  if (!userData) return null;
  //
  return (
    <div
      className="bg-white rounded-lg shadow-[0px_7px_44px_0px_#00000012] px-6 py-6 mb-10"
      id="my-numbers"
    >
      <div className="font-semibold text-xl sm:text-2xl text-title">
        شماره های خریداری شده
      </div>
      <div className="grid grid-cols-12 gap-x-7 gap-y-1">
        {list?.map((e, i) => (
          <div className="col-span-12 lg:col-span-6" key={i}>
            {" "}
            <div className="center-between mt-7 flex-wrap gap-4">
              <div className="center gap-2">
                <Image
                  layout="fixed"
                  height={38}
                  width={38}
                  alt="NAME"
                  src={e?.service_detail?.img}
                />
                <div>
                  <div className="font-semibold text-base text-title opacity-90">
                    {e?.service_detail?.name}
                  </div>
                  <div className="font-normal text-sm text-[#666] dark:text-[#999] opacity-100">
                    نام کشور: {e?.country?.name}
                  </div>
                </div>
              </div>
              {e?.number && (
                <button
                  className="center text-[13px] dark:text-[#f5f5f5] text-[#000] opacity-90"
                  onClick={() => {
                    if (e?.number) {
                      copyToClipboard(e?.number);
                      Success("متن کپی شد ");
                    }
                  }}
                >
                  {" "}
                  شماره: {e?.number}
                </button>
              )}
              {!e?.number && (
                <div className="center text-[13px] dark:text-[#f5f5f5] text-[#000] opacity-80">
                  {" "}
                  شماره ای ثبت نشده است!
                </div>
              )}
              <button
                className="center text-[13px] opacity-75 gap-1 text-xs dark:text-[#f5f5f5] text-[#000]"
                onClick={() => {
                  if (e?.sms) {
                    copyToClipboard(e?.sms);
                    Success("متن کپی شد ");
                  }
                }}
              >
                <span className="">پیامک:</span>
                <span>{e?.sms || "---"}</span>
              </button>
              <div className="center gap-2">
                <div className="full-center px-2 py-1.5 rounded-md bg-[#eee] dark:bg-primaryLight text-xs hover:opacity-90 text-[#3d3d3dd2] dark:text-[#fff]">
                  {e?.status}
                </div>
                {e?.en_status === "Progressing" && (
                  <button
                    onClick={() => handelCancel(e?.id)}
                    className="full-center px-2 h-[28px] rounded-md bg-[#da0000] text-xs hover:opacity-90 text-[#fff]"
                  >
                    {loadingCancel === e?.id && (
                      <ScaleLoader color="#fff" className="scale-50" />
                    )}
                    {loadingCancel !== e?.id && "لغو شماره"}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SectionMyNumbers;
