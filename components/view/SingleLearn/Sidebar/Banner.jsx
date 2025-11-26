import useFetcher from "hooks/useFetcher";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

function Banner({ nameBanner }) {
  const { get } = useFetcher();
  const [dataBanner, setDataBanner] = useState(null);

  const fetchBanner = async () => {
    await get(`theme-options/${nameBanner}`, (res) => {
      setDataBanner(res?.data?.data);
      const bannersLocale = localStorage.getItem("bannersLocale");
      if (!bannersLocale) {
        const bannersLocaleData = {
          [nameBanner]: {
            created_at: new Date(),
            data: res?.data?.data,
          },
        };
        localStorage.setItem(
          "bannersLocale",
          JSON.stringify(bannersLocaleData)
        );
      } else {
        const dataLocale = JSON.parse(bannersLocale);
        localStorage.setItem(
          "bannersLocale",
          JSON.stringify({
            ...dataLocale,
            [nameBanner]: {
              created_at: new Date(),
              data: res?.data?.data,
            },
          })
        );
      }
    });
  };

  useEffect(() => {
    if (typeof window != "undefined") {
      const check = async () => {
        const bannersLocale = localStorage.getItem("bannersLocale");

        if (!bannersLocale) return await fetchBanner();

        const dataLocale = JSON.parse(bannersLocale);
        if (!dataLocale?.[nameBanner]) return await fetchBanner();

        const oneDay = 24 * 60 * 60 * 1000;
        const diffDays = Math.floor(
          (new Date() - new Date(dataLocale?.[nameBanner]?.created_at)) / oneDay
        );

        if (diffDays >= 1) {
          await fetchBanner();
        } else {
          setDataBanner(dataLocale?.[nameBanner]?.data);
        }
      };
      check();
    }
  }, []);

  console.log("dataBanner=>", dataBanner);

  if (!dataBanner) return null;

  return (
    <Link
      href={dataBanner?.link_adds}
      title="مشاهده"
      aria-label="مشاهده"
      className="fade-in w-full bg-[#E9B432] hover:bg-[#e4a812]  rounded-[10px] mb-[17px] min-h-[314px] full-center flex-col"
    >
      <Image
        src={dataBanner?.image_adds?.url || dataBanner?.image_adds}
        width={91}
        height={91}
        layout="fixed"
        alt={dataBanner?.image_adds?.title || dataBanner?.title}
      />

      <div className="text-[#1F1F1F] font-pinar leading-[32px] text-center my-6">
        {dataBanner?.title_add}
      </div>
      <button className="full-center text-[#1F1F1F] font-semibold text-sm bg-[#fff] w-[150px] h-10 rounded-lg">
        {dataBanner?.title_bottom}
      </button>
    </Link>
  );
}

export default Banner;
