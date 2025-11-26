import axios from "axios";
import MyModal from "components/common/MyModal";
import useProfile from "hooks/apis/useProfile";
import { getCookie } from "hooks/useCookie";
import useFetcher from "hooks/useFetcher";
import { headers } from "hooks/useFetcher/config";
import handelErrors from "hooks/useFetcher/handelErrors";
import Image from "next/image";
import { useEffect, useReducer, useState } from "react";
import { useDispatch } from "react-redux";
import { ScaleLoader } from "react-spinners";
import { actionChangeLogin } from "reduxStates/SettingSite/actions";

function ModalFactor({ data, handelClose, setGetAngle }) {
  const [loading, setLoading] = useState("");
  const { post } = useFetcher(null);
  const { userData } = useProfile();
  const dispatch = useDispatch();
  const [getSingleData, setGetSingleData] = useState(null);

  const handelPayment = async (method) => {
    if (!userData) return dispatch(actionChangeLogin(true));

    setLoading(method);

    await post(
      "buy-virtual-number",
      { method, id: getSingleData?.id },
      (res) => {
        handelErrors(res, "post");

        if (method === "wallet") {
          // push("/payment-success");
          setGetAngle((c) => c + 1);
          const myNumbers = document.querySelector("#my-numbers");
          if (myNumbers) {
            const offset = 120;
            const elementPosition =
              myNumbers.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - offset;
            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth",
            });
          }
          handelClose();
        }

        if (method === "online") {
          window.location.href = res?.data?.url;
        }
      },
      {
        baseApi: "https://panel.ariapay.me/api/wordpress-v2/virtual-number/",
      }
    );

    setLoading("");
  };

  const hadnelGetSingleData = async () => {
    if (!data?.open) return null;

    try {
      const res = await axios.get(
        `https://panel.ariapay.me/api/wordpress-v2/virtual-number/get-single?id=${data?.dataCountry?.id}`,
        {
          headers: {
            Accept: "application/json",
            "Content-type": "application/json",
            authorization: "Bearer " + getCookie("token"),
          },
        }
      );

      if (res?.status === 200) {
        setGetSingleData(res?.data?.data);
      } else {
        handelErrors(res);
      }
    } catch (err) {
      handelErrors(err?.response);
    }
  };

  useEffect(() => {
    hadnelGetSingleData();
  }, [data]);

  return (
    <MyModal
      open={data?.open}
      handelClose={handelClose}
      title="ثبت سفارش"
      maxWidth="500px"
    >
      <div>
        <div className="center-between mt-7">
          <div className="center gap-2">
            <Image
              layout="fixed"
              height={38}
              width={38}
              alt="NAME"
              src={data?.dataSelect?.image}
            />
            <div>
              <div className="font-semibold text-base text-title opacity-90">
                {data?.dataSelect?.name_fa}
              </div>
              <div className="font-normal text-sm text-[#666] dark:text-[#999] opacity-100">
                نام کشور:
                {data?.dataCountry?.fa_name}
              </div>
            </div>
          </div>
          <div className="center gap-1 text-[#333] dark:text-[#eee]">
            {Number(data?.dataCountry?.price)?.toLocaleString()}
            <Image
              src="/images/toman.png"
              alt="تومان"
              layout="fixed"
              width={14}
              height={12}
            />
          </div>
        </div>
        <div className="flex items-center justify-start sm:justify-end mt-12 gap-2.5 sm:pr-20">
          {getSingleData?.wallet && (
            <button
              onClick={() => handelPayment("wallet")}
              className="full-center h-[41px] w-[145px] rounded-md bg-primary text-[#fff] text-sm hover:opacity-85"
            >
              {loading === "wallet" ? (
                <ScaleLoader className="scale-[0.6]" color="#fff" />
              ) : (
                `پرداخت با کیف پول`
              )}
            </button>
          )}
          <button
            onClick={() => handelPayment("online")}
            className="full-center h-[41px] w-[125px] rounded-md bg-primary text-[#fff] text-sm hover:opacity-85"
          >
            {loading === "online" ? (
              <ScaleLoader className="scale-[0.6]" color="#fff" />
            ) : (
              `پرداخت آنلاین`
            )}
          </button>
        </div>
      </div>
    </MyModal>
  );
}

export default ModalFactor;
