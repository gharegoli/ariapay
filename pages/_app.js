// JavaScripts swiper js or library sliders
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import "swiper/swiper-bundle.css";

// styles swiper js or library sliders
import localFont from "next/font/local";
import useScroll from "../hooks/useScroll";
import Head from "next/head";
import { Provider } from "react-redux";
import store from "reduxStates/store";
import Loading from "components/common/Loading";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import "styles/globals.css";
import "styles/animation.css";
import { SWRConfig } from "swr";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { domainAddress } from "hooks/useFetcher/config";
import Script from "next/script";

const peydaFont = localFont({
  fallback: ["Arial"],
  preload: true,
  src: [
    {
      path: "../public/fonts/Peyda-v3/Peyda/02-Farsi_Namerals/TTF/PeydaFaNum-Light.ttf",
      weight: "300",
    },
    {
      path: "../public/fonts/Peyda-v3/Peyda/02-Farsi_Namerals/TTF/PeydaFaNum-Medium.ttf",
      weight: "500",
    },
    {
      path: "../public/fonts/Peyda-v3/Peyda/02-Farsi_Namerals/TTF/PeydaFaNum-SemiBold.ttf",
      weight: "600",
    },
    {
      path: "../public/fonts/Peyda-v3/Peyda/02-Farsi_Namerals/TTF/PeydaFaNum-Bold.ttf",
      weight: "700",
    },
  ],
});

///
const clashFont = localFont({
  fallback: ["Arial"],
  preload: true,
  src: [
    {
      path: "../public/fonts/clash/ClashDisplay_Medium.woff",
      weight: "500",
    },
  ],
});

///

function MyApp(props) {
  const { Component, pageProps } = props;
  useScroll();
  const { pathname } = useRouter();

  useEffect(() => {
    if (typeof window != "undefined") {
      const userTheme = localStorage?.getItem("theme");
      const systemTheme = window.matchMedia(
        "(prefers-color-schema: dark)"
      )?.matches;
      if (userTheme === "dark" || (!userTheme && systemTheme)) {
        document.body.classList.add("dark");
        document.querySelector("body")?.setAttribute("data-theme", "dark");
      } else {
        document.body.classList.remove("dark");
        document.querySelector("body")?.setAttribute("data-theme", "light");
      }
    }
  }, []);

  // useEffect(() => {
  //   if (typeof window != "undefined") {
  //     const allImages = document.querySelectorAll("img");

  //     console.log(allImages);

  //     allImages.forEach((e, i) => {
  //       if (e.src?.includes("https://ariapay.me/")) {
  //         e.src = e.src?.replace("https://ariapay.me/", domainAddress);
  //       } else if (e.src?.includes("https://www.ariapay.me/")) {
  //         e.src = e.src?.replace("https://www.ariapay.me/", domainAddress);
  //       }
  //     });
  //   }
  // }, [pathname]);

  return (
    <>
      <SWRConfig
        value={{
          revalidateOnFocus: false,
        }}
      >
        <Provider store={store}>
          <Loading />
          <Component {...pageProps} />
          {/* modals authentication */}
        </Provider>
      </SWRConfig>
      <ToastContainer
        style={{
          fontFamily: `${peydaFont.style.fontFamily} !important`,
          direction: "rtl",
          fontWeight: 500,
        }}
        rtl
        progressClassName={"toastify-progress"}
        toastClassName={"toast_card"}
      />
      <Head>
        {/* <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        /> */}
        {/* <title>Ariapay</title>
        <meta
          name="description"
          property="description"
          content="لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد"
        /> */}

        <meta property="og:locale" content="fa_IR" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Ariapay" />
        <meta property="og:image:width" content="2000" />
        <meta property="og:image:height" content="2000" />
        <meta name="twitter:card" content="summary_large_image" />
        {/* <meta name="robots" content="index, follow" /> */}
        <meta name="theme-color" content="#2860e6" />
        {/* <meta name="robots" content="noindex, nofollow" /> */}

        {/* favicon  */}
        <link rel="icon" type="image/x-icon" href="/images/favicon.webp" />
        <link
          rel="icon"
          type="image/png"
          sizes="192x192"
          href="/icons/192.webp"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="512x512"
          href="/icons/512.webp"
        />
        <link rel="manifest" href="/manifest.json" />
        <link rel="mask-icon" href="/icons/70.svg" color="#2860e6" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <link rel="apple-touch-icon" sizes="120x120" href="/icons/120.webp" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/152.webp" />
        <link rel="apple-touch-icon" sizes="167x167" href="/icons/167.webp" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/180.webp" />
      </Head>
      <style global jsx>
        {`
          :root {
            --font-peyda: ${peydaFont.style.fontFamily};
            --font-clash: ${clashFont.style.fontFamily};
            --font-pinar: ${peydaFont.style.fontFamily};
          }
        `}
      </style>
      <Script src="/javascript/CRISP.js" />
    </>
  );
}

export default MyApp;
