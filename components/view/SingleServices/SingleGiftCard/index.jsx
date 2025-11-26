import axios from "axios";
import classes from "hooks/classes";
import handelErrors from "hooks/useFetcher/handelErrors";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ModalFactor from "./ModalFactor";
import { actionChangeLogin } from "reduxStates/SettingSite/actions";
import useProfile from "hooks/apis/useProfile";
import { useDispatch } from "react-redux";

function SingleGiftCard({ title }) {
  const { query } = useRouter();
  const [regionList, setRegionList] = useState([]);
  const [regionSelect, setRegionSelect] = useState(null);
  const [productList, setProductList] = useState([]);
  const [productSelect, setProductSelect] = useState({ open: false });
  const { userData } = useProfile();
  const dispatch = useDispatch();

  const handelGet = async () => {
    try {
      const res = await axios.get(
        `https://panel.ariapay.me/api/wordpress-v2/gift-cart/regionList?slug=${
          "/" + query?.slug + "/" + query?.childslug
        }`
      );

      if (res?.status === 200) {
        setRegionList(res?.data?.data);
        setRegionSelect(res?.data?.data[0]);
      }
    } catch (err) {
      handelErrors(err?.response);
    }
  };

  const handelGetProductList = async () => {
    try {
      const res = await axios.get(
        `https://panel.ariapay.me/api/wordpress-v2/gift-cart/productList?id=${regionSelect?.giftcard_id}&region_id=${regionSelect?.id}`
      );

      if (res?.status === 200) {
        setProductList(res?.data?.data);
      }
    } catch (err) {
      handelErrors(err?.response);
    }
  };

  useEffect(() => {
    if (query?.slug === "gift-card" && query?.childslug) {
      handelGet();
    }
  }, []);

  useEffect(() => {
    if (regionSelect) {
      handelGetProductList();
    }
  }, [regionSelect]);

  if (!regionList?.length) return null;

  return (
    <section className="container mt-20">
      <div className="bg-white rounded-lg shadow-[0px_7px_44px_0px_#00000012] px-[19px] sm:px-7 py-6">
        <div className="font-semibold text-[18px] sm:text-2xl text-title w-full mb-3 sm:mb-5 gap-1.5 center">
          <span className="rounded-full w-6 sm:w-7 h-6 sm:h-7 text-white bg-title shadow-medium full-center text-sm sm:text-[17.5px] pt-1">
            1
          </span>
          انتخاب ریجن
        </div>
        <div className="center gap-3">
          {regionList?.map((e, i) => (
            <button
              key={i}
              className={classes(
                "center gap-2.5 sm:gap-3.5 rounded-md sm:rounded-lg border border-solid border-[#9191913d] dark:border-none px-3.5 sm:px-5 h-[40px] sm:h-[50px] text-xs sm:text-base hover:opacity-85",
                e?.id === regionSelect?.id
                  ? "bg-primary text-white dark:text-[#f5f5f5] shadow-sm"
                  : "bg-white text-[#444] dark:text-[#f5f5f5]"
              )}
              onClick={() => setRegionSelect(e)}
            >
              <Image
                src={e?.image}
                alt={e?.name}
                layout="fixed"
                width={23}
                height={23}
                className="rounded-full max-w-[18px] sm:max-w-[23px]"
              />
              {e?.name}
            </button>
          ))}
        </div>

        {!productList?.length ? null : (
          <div className="mt-10">
            <div className="font-semibold text-[18px] sm:text-2xl text-title w-full mb-3 sm:mb-5 gap-1.5 center">
              <span className="rounded-full w-6 sm:w-7 h-6 sm:h-7 text-white bg-title shadow-medium full-center text-sm sm:text-[17.5px] pt-1">
                2
              </span>
              انتخاب گیفت کارت
            </div>
            <div className="grid grid-cols-12 gap-2 sm:gap-4">
              {productList?.map((e, i) => (
                <div
                  className="relative col-span-6 sm:col-span-4 2md:col-span-3 xl:col-span-2 group"
                  key={i}
                >
                  <div className="absolute bg-[#00c2c2b7] top-0 left-0 rounded-full w-9 h-9 z-0 opacity-0 group-hover:opacity-100"></div>
                  <button
                    onClick={() => {
                      if (!userData) return dispatch(actionChangeLogin(true));

                      setProductSelect((c) => ({
                        open: true,
                        product: e,
                        region: regionSelect,
                      }));
                    }}
                    className="bg-white group-hover:bg-[#ffffffc7] dark:group-hover:bg-primaryLight rounded-md sm:rounded-xl border border-solid border-[#f0f0f0] dark:border-primaryLight px-3 sm:px-6 py-4 sm:py-7 backdrop-blur-xl z-10 w-full group-hover:shadow-[0px_7px_22px_rgba(0,0,0,0.05)] h-full"
                  >
                    <div className="text-xs sm:text-sm text-title text-center">
                      {e?.name}
                    </div>
                    <div className="text-base sm:text-xl text-primary text-center font-extrabold mt-3">
                      <span className="text-sm mr-[1px]">$</span>
                      {e?.price}
                    </div>
                    <div className="text-xs sm:text-base text-title text-center font-semibold mt-2">
                      {Number(e?.irPrice)?.toLocaleString()}
                      <span className="text-[10px] sm:text-sm mr-1">تومان</span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <ModalFactor
        handelClose={() => setProductSelect({ open: false })}
        data={productSelect}
      />
    </section>
  );
}

export default SingleGiftCard;
