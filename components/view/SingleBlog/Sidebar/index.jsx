import NewServices from "components/view/Home/NewServices";
import classes from "hooks/classes";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { getSlug } from "pages/[slug]";

const IconWrite = dynamic(() => import("icons/IconWrite.svg"), { ssr: false });
const IconDate = dynamic(() => import("icons/IconDate.svg"), { ssr: false });

function Sidebar({ sidebar }) {
  return (
    <>
      {/* services  */}
      <section className="hidden lg:block ">
        <div className="mb-[41px] last:mb-0 fade-in">
          <div className="text-[#232121] dark:text-[#EDEDED] font-bold text-[23px] sm:text-[25px] center gap-[9px] sm:gap-[19px] mb-5 lg:mb-3.5">
            <i className="w-[14px] h-[14px] rounded-[3px] bg-[#2860E6] block"></i>
            جدیدترین خدمات
          </div>
          <div className="grid grid-cols-12 gap-[15px]">
            {sidebar?.services?.data?.data?.map((e, i) => (
              <Link
                href={`/${getSlug(e?.link_service)}`}
                className="col-span-6 bg-[#fff] dark:bg-[#0D2050] rounded-[9px] shadow-[0px_7px_44px_0px_#00000012] min-h-[143px] full-center flex-col gap-[13px] hover:shadow-medium hover:scale-105 glass"
                key={i}
              >
                <Image
                  src={e?.icon_service}
                  alt={e?.title_fr}
                  width={70}
                  height={70}
                  layout="fixed"
                />

                <div className="text-[#1955E5] dark:text-[#E4E4E4] font-semibold text-center text-sm px-2">
                  {e?.title_fr}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="lg:hidden">
        <NewServices listData={sidebar?.services?.data?.data} />
      </div>
      {/* relation blogs  */}
      <div className="hidden lg:block ">
        {[1, 2]?.map((e, i) => (
          <section key={i} className="mt-12  fade-in">
            <div className="text-[#232121] dark:text-[#EDEDED] font-bold text-base sm:text-[25px] center gap-[9px] sm:gap-[19px] lg:mb-[27px] ">
              <i className="w-[14px] h-[14px] rounded-[3px] bg-[#2860E6] block"></i>
              منتخب سردبیر
            </div>
            {sidebar?.posts?.data?.posts
              ?.slice(i * 3, (i + 1) * 3)
              ?.map((e, i) => (
                <Link
                  key={i}
                  href={`${e?.link}`}
                  className={classes(
                    "h-[220px]",
                    "rounded-[14px] md:rounded-[19px] shadow-[0px_7px_44px_0px_#00000012] relative overflow-hidden mb-[14px] md:mb-5 group block "
                  )}
                >
                  <Image
                    src={e?.image_full}
                    alt={e?.title}
                    width={200}
                    height={200}
                    layout="responsive"
                    className="absolute top-2/4 left-2/4 -translate-x-2/4 -translate-y-2/4 object-cover min-h-full min-w-full group-hover:scale-110"
                  />
                  <div
                    className={classes(
                      "absolute bg-gradient-to-t from-[#000000c9] via-[#00000091] to-[#00000000] w-full h-full flex items-start justify-end flex-col",
                      "px-4 md:px-6 pb-4  md:pb-5"
                    )}
                  >
                    {e?.categories?.length ? (
                      <div
                        className={classes(
                          " text-[#fff] font-semibold bg-primary md:py-[7px] rounded-[9px]",
                          "px-2.5 text-[13px] md:text-sm"
                        )}
                      >
                        {e?.categories[0]?.title}
                      </div>
                    ) : null}
                    <div
                      className={classes(
                        "text-[15px] text-base leading-[23px] md:leading-[25px] my-2.5 md:my-[13px]",
                        "font-semibold text-[#fff] "
                      )}
                    >
                      {e?.title}
                    </div>
                    <div className="center">
                      <div
                        className={classes(
                          "center gap-1.5 md:gap-1.5 text-[#fff] dark:text-[#D3D3D3] font-semibold text-[11px]",
                          "text-[11px] md:text-[13px]"
                        )}
                      >
                        <IconWrite className="[&>path]:stroke-[#D3D3D3] scale-90 md:scale-100" />
                        {e?.author}
                      </div>
                      <span className="block w-[4.5px] h-[4.5px] rounded-full bg-[#D9D9D9B2] mx-3"></span>
                      <div
                        className={classes(
                          "center gap-1.5 md:gap-1.5 text-[#fff] dark:text-[#D3D3D3] font-semibold text-[11px]",
                          "text-[11px] md:text-[13px]"
                        )}
                      >
                        <IconDate className="scale-90" />
                        {new Date(e?.last_date)?.toLocaleDateString("fa-IR", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                    </div>{" "}
                  </div>
                </Link>
              ))}
          </section>
        ))}
      </div>
    </>
  );
}

export default Sidebar;
