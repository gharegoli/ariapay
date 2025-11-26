import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"));

function BannerLatary() {
  const { get } = useFetcher();
  const [dataBanner, setDataBanner] = useState(null);
  const nameBanner = "adds_blog2";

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
    <section className="bg-[#234E8D] rounded-[9px] overflow-hidden relative h-[459px] mt-8 hidden lg:block">
      <Image
        src="/images/shape-lines.webp"
        alt="shape"
        width={500}
        height={500}
        layout="fixed"
        className="absolute top-0 left-0 opacity-[0.07] scale-[2.7] pointer-events-none select-none"
      />
      <div className="px-6 pt-5">
        <div className="text-[22px] font-bold text-[#fff]">
          {dataBanner?.title_add}
        </div>
        <div className="text-[#ECECEC] text-justify leading-[26px] max-w-[341px] my-[22px] text-sm">
          {dataBanner?.description_add}
        </div>
        <Link
          href="/dv-lottery-register"
          title={dataBanner?.title_bottom}
          className="full-center text-[#2E5D9C] w-fit gap-2 sm:gap-2.5 rounded-lg min-w-[147px] sm:min-w-[160px] px-4 h-[46px] sm:h-12 bg-[#FEFEFE] glass hover:opacity-90 text-[15px] sm:text-base"
        >
          {dataBanner?.title_bottom}
          <IconArrowLeft className="[&>path]:stroke-[#2E5D9C]" />
        </Link>
      </div>
      <div>
        <Image
          src="/images/line-stars-shape.webp"
          alt="shape-lines"
          layout="fixed"
          width={250}
          height={245}
          className="absolute bottom-50 left-5 max-w-[250px] object-cover animate-pulse"
        />
        <Image
          src={dataBanner?.image_adds}
          alt={dataBanner?.title}
          layout="fixed"
          width={252}
          height={320}
          className="absolute bottom-0 left-2"
        />
      </div>
    </section>
  );
}

export default BannerLatary;
