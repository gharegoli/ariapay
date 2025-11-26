import classes from "hooks/classes";
import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const IconClose2 = dynamic(() => import("icons/IconClose2.svg"), {
  ssr: false,
});
const IconArrowTop = dynamic(() => import("icons/IconArrowTop.svg"), {
  ssr: false,
});

function Banner({ showBanner, setShowBanner }) {
  const { get } = useFetcher(false);
  const [closeBanner, setCloseBanner] = useState(false);
  const [bannersData, setBannersData] = useState(null);

  useEffect(() => {
    if (!bannersData?.data?.baner_top?.baner_top_d) {
      setShowBanner(false);
      setCloseBanner(false);
    }
  }, [bannersData]);

  useEffect(() => {
    if (typeof window != "undefined") {
      const fetch = async () => {
        await get("theme-options/banners", (res) => {
          setBannersData(res);
          localStorage.setItem(
            "banners",
            JSON.stringify({ created_at: new Date(), data: res })
          );
        });
      };

      fetch();
    }
  }, []);

  console.log("bannersData=>", bannersData);

  if (!bannersData?.data?.baner_top?.baner_top_d) return null;

  return (
    <div
      className={classes(
        "fixed bottom-0 left-0 sm:relative",
        closeBanner ? "translate-y-full sm:hidden" : "translate-y-0",
        "sm:translate-y-0"
      )}
    >
      <Link
        href={bannersData?.data?.baner_top?.linke_baner || "#"}
        className="hidden sm:block"
      >
        <Image
          src={bannersData?.data?.baner_top?.baner_top_d?.url}
          alt={bannersData?.data?.baner_top?.baner_top_d?.alt}
          layout="responsive"
          width={200}
          height={100}
        />
      </Link>
      <button
        onClick={() => {
          setCloseBanner((c) => !c);
          setShowBanner((c) => !c);
        }}
        title="بستن"
        aria-label="بستن تبلیغ"
        className="absolute full-center w-7 h-6 rounded-t-md top-0 sm:top-1 left-4 sm:left-1 -translate-y-full sm:translate-y-0 z-10 bg-white shadow-medium sm:bg-[#fff0]"
      >
        {closeBanner ? (
          <IconArrowTop className="scale-[0.85] dark:[&>path]:stroke-[#fff] sm:[&>path]:stroke-[#fff]" />
        ) : (
          <IconClose2 className="scale-[0.85] dark:[&>path]:stroke-[#fff] sm:[&>path]:stroke-[#fff]" />
        )}
      </button>
      <Link
        href={bannersData?.data?.baner_mobile?.linke_baner_mobile || "#"}
        className="sm:hidden"
      >
        <Image
          src={bannersData?.data?.baner_mobile?.baner_top_m?.url}
          alt={bannersData?.data?.baner_mobile?.baner_top_m?.alt}
          layout="responsive"
          width={200}
          height={100}
        />
      </Link>
    </div>
  );
}

export default Banner;
