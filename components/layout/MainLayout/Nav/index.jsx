import Image from "next/image";
import { dataNavLinks } from "../data";
import Link from "next/link";
import dynamic from "next/dynamic";
import Search from "./Search";
import DarkMode from "./DarkMode";
import { useEffect, useRef, useState } from "react";
import MegaMenu from "./MegaMenu";
import classes from "hooks/classes";
import Banner from "./Banner";
import useProfile from "hooks/apis/useProfile";
import UserMenu from "./UserMenu";
const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);
const IconUser = dynamic(
  () => import("components/layout/MainLayout/icons/IconUser.svg"),
  { ssr: false }
);
const IconMenu = dynamic(
  () => import("components/layout/MainLayout/icons/IconMenu.svg"),
  { ssr: false }
);

function Nav({ setOpenMenu, megaMenuList }) {
  const [openMega, setOpenMega] = useState(false);
  const progressLine = useRef();
  const [showBanner, setShowBanner] = useState(true);
  const { userData } = useProfile();

  const handleScroll = () => {
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const currentScroll = window.scrollY;
    const scrollPercentage = (currentScroll / totalHeight) * 100;
    progressLine.current.style.width = scrollPercentage + "%";
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleScroll);
      handleScroll();

      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, []);
  console.log("userData=>", userData);

  return (
    <>
      <nav className=" w-full shadow-[0px_10px_32px_0px_#0000000A] bg-white center fixed top-0 right-0 z-50 flex-col">
        <Banner showBanner={showBanner} setShowBanner={setShowBanner} />
        <div className="w-full h-[60px] sm:h-[85px] full-center">
          <div
            ref={progressLine}
            className={classes(
              "absolute right-0 w-0 h-[3px] from-[#1955E500] to-[#1955E5] bg-gradient-to-l rounded-full bottom-0",
              openMega !== false ? "opacity-0" : "opacity-100"
            )}
          ></div>
          <div className="container">
            <div className="center-between">
              <button
                onClick={() => setOpenMenu(true)}
                title="منو"
                className="full-center hover:opacity-80 2md:hidden"
              >
                <IconMenu className="dark:[&>path]:stroke-[#fff]" />
              </button>
              <div className="center gap-2 lg:gap-[37px]">
                <Link title="آریاپی" aria-label="آریاپی" href="/">
                  <Image
                    src="/images/logo.webp"
                    alt="Ariapay"
                    width={150}
                    height={32}
                    layout="fixed"
                    loading="eager"
                    className="dark:hidden max-w-[131px] sm:max-w-[150px]"
                    prefix={true}
                  />
                  <Image
                    src="/images/logo-light.webp"
                    alt="Ariapay"
                    width={150}
                    height={32}
                    layout="fixed"
                    loading="eager"
                    className="hidden dark:block max-w-[131px] sm:max-w-[150px]"
                    prefix={true}
                  />
                </Link>
                <ul className="hidden 2md:center gap-1 lg:gap-[20px]">
                  {dataNavLinks?.map((e, i) => (
                    <li key={i}>
                      {e?.href ? (
                        <Link
                          onMouseMove={() => {
                            if (e?.child) {
                              setOpenMega(i);
                            }
                          }}
                          aria-label="مشاهده"
                          href={e?.href}
                          className="center gap-[7px] pr-3.5 pl-4 hover:bg-primaryLight hover:text-primary rounded-[9px] h-12 group glass dark:text-[#fff]"
                        >
                          {e?.text}
                          {e?.child && (
                            <IconBottom className="group-hover:[&>path]:stroke-primary dark:group-hover:[&>path]:stroke-[#fff] dark:[&>path]:stroke-[#fff]" />
                          )}
                        </Link>
                      ) : (
                        <span
                          onMouseMove={() => {
                            if (e?.child) {
                              setOpenMega(i);
                            }
                          }}
                          className="center gap-[7px] pr-3.5 pl-4 hover:bg-primaryLight hover:text-primary rounded-[9px] h-12 group glass dark:text-[#fff]"
                        >
                          {e?.text}
                          {e?.child && (
                            <IconBottom className="group-hover:[&>path]:stroke-primary dark:group-hover:[&>path]:stroke-[#fff] dark:[&>path]:stroke-[#fff]" />
                          )}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="center gap-[17px]">
                <Search />
                <div className="hidden 2md:center">
                  <DarkMode />
                </div>
                {userData && <UserMenu />}
                {!userData && (
                  <Link
                    href="https://panel.ariapay.me/user/login"
                    target="_blank"
                    title=" ورود و ثبت نام"
                    className="hidden 2md:full-center gap-2 rounded-lg text-[#fff] bg-[#2860E6] w-[158px] h-12 hover:opacity-80 glass"
                  >
                    <IconUser />
                    ورود و ثبت نام
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
        <MegaMenu openMega={openMega} megaMenuList={megaMenuList} />
      </nav>

      {/* bg  */}

      <div
        className={classes(
          "fixed top-0 left-0 w-full h-svh bg-[#01091B4D] z-[11] hidden 2md:block",
          openMega !== false ? "" : "opacity-0 select-none pointer-events-none"
        )}
        onMouseMove={() => {
          if (openMega !== false) setOpenMega(false);
        }}
      ></div>
      <div
        className={classes(
          showBanner ? "h-[60px] sm:h-[120px]" : "h-[60px] sm:h-[85px]"
        )}
      ></div>
    </>
  );
}

export default Nav;
