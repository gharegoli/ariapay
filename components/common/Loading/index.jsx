import classes from "hooks/classes";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MoonLoader, PulseLoader, ScaleLoader } from "react-spinners";
import { endLoading, startLoading } from "reduxStates/SettingSite/actions";
import { Router } from "next/router";
import Image from "next/image";

function Loading() {
  const setting = useSelector((state) => state.setting);
  const dispatch = useDispatch();

  useEffect(() => {
    const startLoadingFon = () => dispatch(startLoading());
    const endLoadingFon = () => dispatch(endLoading());

    Router.events.on("routeChangeStart", startLoadingFon);
    Router.events.on("routeChangeComplete", endLoadingFon);
    Router.events.on("routeChangeError", endLoadingFon);

    return () => {
      Router.events.off("routeChangeStart", startLoadingFon);
      Router.events.off("routeChangeComplete", endLoadingFon);
      Router.events.off("routeChangeError", endLoadingFon);
    };
  }, []);

  if (!setting?.loading) return null;

  return (
    <div
      className={classes(
        "full-center fixed top-0 left-0 w-full h-full backdrop-blur-md z-[1000000000] transition-medium bg-[#00000023] bg-opacity-75",
        setting?.loading
          ? "pointer-events-auto opacity-1"
          : "pointer-events-none select-none opacity-0"
      )}
    >
      <div className="w-[95%] max-w-[400px] h-[210px] rounded-lg bg-white shadow-medium full-center flex-col pt-2 overflow-hidden">
        <Image
          src="/images/logo-loading.gif"
          alt="درحال دریافت اطلاعات"
          width={180}
          height={100}
          layout="fixed"
          sizes="15vw"
          className="scale-[2.5] dark:hidden"
        />
        <Image
          src="/images/logo-light.webp"
          alt="درحال دریافت اطلاعات"
          width={180}
          height={100}
          layout="fixed"
          className="hidden dark:block mb-5"
          sizes="15vw"
        />
        <div className="text-center text-[#444444] dark:text-[#f5f5f5] font-semibold text-lg mt-2 center mb-2.5 z-10">
          درحال دریافت اطلاعات لطفا منتظر بمانید ...
        </div>

        <div className="dark:hidden">
          <ScaleLoader className="scale-75" color="#444444" />
        </div>
        <div className="hidden dark:block">
          <ScaleLoader className="scale-75" color="#f5f5f5" />
        </div>
      </div>
    </div>
  );
}

export default Loading;
