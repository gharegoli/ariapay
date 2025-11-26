import MyModal from "components/common/MyModal";
import useProfile from "hooks/apis/useProfile";
import { getCookie } from "hooks/useCookie";
import useFetcher from "hooks/useFetcher";
import handelErrors from "hooks/useFetcher/handelErrors";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useReducer, useState } from "react";
import { useDispatch } from "react-redux";
import { ScaleLoader } from "react-spinners";
import { actionChangeLogin } from "reduxStates/SettingSite/actions";
const IconPlus = dynamic(
  () => import("components/view/SingleServices/icons/IconPlus.svg"),
  { ssr: false }
);
const IconMin = dynamic(
  () => import("components/view/SingleServices/icons/IconMin.svg"),
  { ssr: false }
);

function ModalFactor({ data, handelClose }) {
  const [loading, setLoading] = useState("");
  const { userData } = useProfile();
  const dispatch = useDispatch();
  const { post } = useFetcher(false);
  const [quantity, setQuantity] = useState(1);

  const handelPayment = async (method) => {
    if (!userData) return dispatch(actionChangeLogin(true));

    setLoading(method);

    await post(
      "gift-cart/submitOrder",
      {
        method,
        product_id: data?.product?.id,
        quantity,
        region_id: data?.region?.id,
      },
      (res) => {
        handelErrors(res, "post");

        if (method === "wallet") {
          window.location.href = `https://panel.ariapay.me/redirect-to-panel?type=profile&token=${getCookie(
            "token"
          )}`;
          handelClose();
        }

        if (method === "online") {
          window.location.href = res?.data?.url;
        }
      },
      {
        baseApi: "https://panel.ariapay.me/api/wordpress-v2/",
      }
    );

    setLoading("");
  };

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
              alt={data?.region?.name}
              src={data?.region?.image}
              className="rounded-full"
            />
            <div>
              <div className="font-semibold text-base text-title opacity-90">
                {data?.product?.name}
              </div>
              <div className="font-normal text-sm text-[#666] dark:text-[#999] opacity-100 mt-1">
                نام کشور:
                {data?.region?.name}
              </div>
            </div>
          </div>
          <div className="flex items-end flex-col gap-2">
            <div className="center gap-1 text-[#333] dark:text-[#eee]">
              {Number(data?.product?.irPrice * quantity)?.toLocaleString()}
              <span className="text-xs text-[#888]">تومان</span>
            </div>
            <div className="center gap-2">
              <button
                onClick={() => setQuantity((c) => c + 1)}
                className="full-center w-5 h-5 rounded-[5px] border border-solid border-[#c7c7c7] bg-white"
              >
                <IconPlus className="opacity-85" />
              </button>
              <span className="text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity((c) => (c <= 1 ? 1 : c - 1))}
                className="full-center w-5 h-5 rounded-[5px] border border-solid border-[#c7c7c7] bg-white"
              >
                <IconMin className="opacity-85" />
              </button>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-start sm:justify-end mt-12 gap-2.5 sm:pr-20">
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
