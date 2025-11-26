import useFetcher from "hooks/useFetcher";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

function BannerGPT() {
  const { get } = useFetcher();
  const [dataBanner, setDataBanner] = useState(null);
  const nameBanner = "adds_trainings";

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
    <section className="hidden 2md:center bg-[#2860E6] min-h-[237px] w-full relative mt-20 mb-28 py-6">
      <Image
        src="/images/shape-lines.webp"
        alt="شیپ"
        width={70}
        height={70}
        layout="responsive"
        className="absolute left-0 top-0 min-w-full max-h-full object-cover opacity-[0.03] select-none pointer-events-none"
        objectFit="cover"
      />
      <div className="container relative fade-in">
        <div className="font-pinar text-[#fff] text-xl max-w-[70%] text-justify">
          {dataBanner?.description_add}
        </div>
        <div className="font-semibold text-[32px] font-pinar text-[#fff] mt-[13px] mb-[36px]">
          {dataBanner?.title_add}
        </div>
        <Link
          title={dataBanner?.title_bottom}
          aria-label={dataBanner?.title_bottom}
          href={dataBanner?.link_adds}
          className="full-center bg-[#ECF2FF] rounded-lg w-[192px] h-[51px] text-[#2860E6] hover:opacity-80 glass"
        >
          {dataBanner?.title_bottom}
        </Link>

        <Image
          src={dataBanner?.image_adds?.url}
          alt={dataBanner?.image_adds?.alt}
          width={370}
          height={370}
          layout="fixed"
          className="absolute left-5 lg:left-0 -bottom-6 max-w-[400px] lg:max-w-[441px]"
        />
      </div>
    </section>
  );
}

export default BannerGPT;
