import classes from "hooks/classes";
import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
import Image from "next/image";
// import styles from "../styles.module.css";
import Link from "next/link";
import { useEffect, useState } from "react";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"));

function BannerHotel({ nameBanner = "adds_site1" }) {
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
    <section className="container mt-16 sm:mt-36">
      <div
        className="center-between flex-col 2md:flex-row rounded-lg relative h-[580px] 2md:h-[295px] px-5 md:pl-8 2md:pr-12 py-5 md:py-10 gap-y-10"
        style={{
          backgroundColor: dataBanner?.background_color,
        }}
      >
        {/* <Image
          src="/images/shape-lines.webp"
          alt="shape-lines"
          width={300}
          height={200}
          layout="responsive"
          className="absolute top-0 left-0 object-cover min-w-full h-[640px]  2md:max-h-[295px] rounded-lg opacity-[0.09] select-none pointer-events-none"
        /> */}

        <div className="2md:max-w-[55%] xl:max-w-none fade-in">
          <div className="font-bold text-[22px] sm:text-[30px] text-[#fff]">
            {dataBanner?.title_add}
          </div>
          <div className="text-xs sm:text-[15px] text-justify text-[#fff] my-[22px] sm:my-[29px] max-w-[669px] leading-[23px]">
            {dataBanner?.description_add}
          </div>
          <Link
            href={dataBanner?.link_adds || "#"}
            title={dataBanner?.title_bottom}
            className="full-center text-[#406EE2] gap-2 sm:gap-2.5 rounded-lg min-w-[147px] sm:min-w-[160px] px-3 w-fit h-[46px] sm:h-12 bg-[#FEFEFE] glass hover:opacity-90 text-[15px] sm:text-base"
            target="_blank"
          >
            {dataBanner?.title_bottom}
            <IconArrowLeft className="[&>path]:stroke-[#406EE2]" />
          </Link>
        </div>
        {/* image  */}
        <Image
          src={dataBanner?.image_adds?.url || dataBanner?.image_adds}
          alt={dataBanner?.image_adds?.alt || dataBanner?.title_add}
          width={400}
          height={400}
          layout="fixed"
          className="absolute left-5 -bottom-0.5  min-h-[300px] sm:min-h-[416px] object-cover max-w-[350px] sm:max-w-[599px]"
        />
      </div>
    </section>
  );
}

export default BannerHotel;
