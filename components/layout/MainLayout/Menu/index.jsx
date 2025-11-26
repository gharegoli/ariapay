import classes from "hooks/classes";
import Image from "next/image";
import Search from "./Search";
import Link from "next/link";
import dynamic from "next/dynamic";
import { dataMenu } from "./data";
import DarkMode from "../Nav/DarkMode";
import { useState } from "react";
import { dataSocial } from "../data";
import { dataMenusMega, dataTabsBlog } from "../Nav/MegaMenu/data";

const IconUser = dynamic(() => import("icons/IconUser.svg"), { ssr: false });
const IconBottom = dynamic(() => import("../icons/IconBottom.svg"), {
  ssr: false,
});

function Menu({ open, setOpen, megaMenuList }) {
  const [childOpen, setChildOpen] = useState(null);
  const [childOpenChild, setChildOpenChild] = useState(null);

  console.log("megaMenuList=>", megaMenuList);

  return (
    <>
      <div
        className={classes(
          "fixed top-0 right-0 bg-[#fff] dark:bg-[#0a1c49] h-[100dvh] overflow-auto none-scroll w-[249px] z-[60] items-start justify-between flex-col pb-3 flex 2md:hidden",

          open ? "" : "translate-x-full select-none pointer-events-none"
        )}
      >
        <div className="w-full">
          <div className="p-[13px] mb-4 mt-2">
            <Image
              src="/images/logo.webp"
              alt="آریاپی"
              width={99}
              height={20}
              layout="fixed"
              className="dark:hidden"
            />
            <Image
              src="/images/logo-light.webp"
              alt="آریاپی"
              width={99}
              height={20}
              layout="fixed"
              className="hidden dark:block"
            />
          </div>
          {/* <div className="px-3.5 my-[17px]">
            <Search />
          </div> */}
          <Link
            className=" block h-[50px] border-t border-b border-[#E1E1E1] dark:border-[#305CC8] center px-3 text-[#434343] dark:text-[#f5f5f5] text-[13px] gap-2.5 hover:opacity-85"
            href="https://panel.ariapay.me/user/login"
            target="_blank"
            rel="nofollow"
          >
            <span className="bg-[#2860E6] w-[26px] h-[26px] rounded-full full-center">
              <IconUser className="scale-75 [&>*]:stroke-[#fff]" />
            </span>
            ورود و ثبت نام
          </Link>
          <ul className="px-3.5 mt-[17px]">
            {megaMenuList?.map((e, i) => (
              <li key={e?.id} className="mb-[21px] last:mb-0">
                <button
                  className="center-between w-full"
                  onClick={(event) => {
                    event.stopPropagation();
                    setChildOpen((c) => (c === i ? null : i));
                  }}
                >
                  <div className="center text-[#353535] dark:text-[#f5f5f5] font-semibold text-xs gap-[5px]">
                    {e?.title}
                  </div>
                  {e?.children && (
                    <span>
                      <IconBottom className="scale-90 dark:[&>path]:stroke-[#ffff]" />
                    </span>
                  )}
                </button>
                {e?.children && (
                  <ul
                    className={classes(
                      "bg-[#f5f5f5] dark:bg-[#0d2a71] rounded-md overflow-hidden",
                      childOpen === i
                        ? "mt-2 max-h-screen py-2 px-2.5 "
                        : "max-h-0"
                    )}
                  >
                    {e?.children?.map((e, i) => (
                      <li key={e?.id} className="mb-2.5 last:mb-0">
                        <button
                          onClick={(event) => {
                            event.stopPropagation();
                            setChildOpenChild((c) => (c === i ? null : i));
                          }}
                          className="center-between w-full"
                        >
                          <div className="center text-[#353535] dark:text-[#fff] font-semibold text-xs gap-[5px]">
                            {e?.title}
                          </div>
                          {e?.children && (
                            <span>
                              <IconBottom className="scale-90 dark:[&>path]:stroke-[#ffff]" />
                            </span>
                          )}
                        </button>
                        {e?.children && (
                          <ul
                            className={classes(
                              "bg-[#e3e3e3] dark:bg-[#153993] rounded-md overflow-hidden",
                              childOpenChild === i
                                ? "mt-2 max-h-screen py-2 px-3.5 mr-2"
                                : "max-h-0"
                            )}
                          >
                            {e?.children?.map((e, i) => (
                              <li key={e?.id} className="mb-2.5 last:mb-0">
                                <Link href={e?.slug} className="center-between">
                                  <div className="center text-[#353535] dark:text-[#fff] font-semibold text-xs gap-[5px]">
                                    {e?.title}
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            {dataMenusMega?.blog?.map((e, i) => (
              <li key={e?.id} className="mb-[21px] last:mb-0">
                <button className="center-between w-full">
                  <Link
                    href={e?.href}
                    className="center text-[#353535] dark:text-[#f5f5f5] font-semibold text-xs gap-[5px]"
                  >
                    {e?.text}
                  </Link>
                  <span
                    onClick={(event) => {
                      event.stopPropagation();
                      setChildOpen((c) =>
                        c === (i + 1) * megaMenuList?.length
                          ? null
                          : (i + 1) * megaMenuList?.length
                      );
                    }}
                  >
                    <IconBottom className="scale-90 dark:[&>path]:stroke-[#ffff]" />
                  </span>
                </button>
                <ul
                  className={classes(
                    "bg-[#f5f5f5] dark:bg-[#0d2a71] rounded-md overflow-hidden",
                    childOpen === (i + 1) * megaMenuList?.length
                      ? "mt-2 max-h-screen py-2 px-2.5 "
                      : "max-h-0"
                  )}
                >
                  {dataTabsBlog[i]?.map((e, i) => (
                    <li key={e?.id} className="mb-2.5 last:mb-0">
                      <Link
                        href={e?.link || "#"}
                        onClick={(event) => {
                          event.stopPropagation();
                          setChildOpenChild((c) => (c === i ? null : i));
                        }}
                        className="center-between w-full"
                      >
                        <div className="center text-[#353535] dark:text-[#fff] font-semibold text-xs gap-[5px]">
                          {e?.title}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
        <div className="full-center w-full px-4 flex-col gap-4">
          <div className="center gap-[21px] sm:gap-[25px]">
            {dataSocial?.map((e, i) => (
              <Link
                aria-label="مشاهده"
                href={e?.href}
                key={i}
                className="hover:opacity-80"
                target="_blank"
                 rel="nofollow"
              >
                {e.icon}
              </Link>
            ))}
          </div>
          <DarkMode />
        </div>
      </div>

      <div
        onClick={() => {
          if (open) {
            setOpen(false);
          }
        }}
        className={classes(
          open ? "" : " opacity-0 select-none pointer-events-none",
          "fixed top-0 left-0 w-full h-full bg-[#00000026] z-50 block 2md:hidden"
        )}
      ></div>
    </>
  );
}

export default Menu;
