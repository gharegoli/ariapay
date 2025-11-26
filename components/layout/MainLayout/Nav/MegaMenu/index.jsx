import classes from "hooks/classes";
import { dataMenusMega } from "./data";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import CardLearn from "components/view/Learns/SliderLearns/Card";
import useFetcher from "hooks/useFetcher";
import { ScaleLoader } from "react-spinners";

const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);

function MegaMenu({ openMega, megaMenuList }) {
  const [tabActive, setTabActive] = useState(0);
  const [loadingFetchData, setLoadingFetchData] = useState(true);
  const [dataTabBlogs, setDataTabBlogs] = useState({
    blog: [],
    news: [],
    trainings: [],
  });
  const { get } = useFetcher(false);

  useEffect(() => {
    if (openMega === 1) {
      const handelFetch = async () => {
        const copy = { blog: [], news: [], trainings: [] };

        setLoadingFetchData(true);

        await get(`list/blog?per_page=3`, (res) => {
          copy.blog = res?.data?.posts;
        });

        await get(`list/news?per_page=3`, (res) => {
          copy.news = res?.data?.posts;
        });

        await get(`list/trainings?per_page=3`, (res) => {
          copy.trainings = res?.data?.posts;
        });

        setDataTabBlogs(copy);

        localStorage.setItem(
          "dataTabBlogs",
          JSON.stringify({ created_at: new Date(), data: copy })
        );
        setLoadingFetchData(false);
      };
      const handelCheck = async () => {
        if (localStorage.getItem("dataTabBlogs")) {
          const savedData = JSON.parse(localStorage.getItem("dataTabBlogs"));

          const oneDay = 24 * 60 * 60 * 1000;
          const diffDays = Math.floor(
            (new Date() - new Date(savedData?.created_at)) / oneDay
          );

          if (diffDays >= 1) {
            await handelFetch();
          } else {
            setDataTabBlogs(savedData?.data);
            setLoadingFetchData(false);
          }
        } else {
          await handelFetch();
        }
      };

      handelCheck();
    }
  }, [openMega]);

  return (
    <div
      className={classes(
        openMega !== false ? "max-h-screen py-10" : "max-h-0",
        "w-full overflow-hidden bg-white hidden 2md:block"
      )}
      style={{
        height: openMega === 0 ? "490px" : "420px",
      }}
    >
      <div className="container relative">
        {/* mega menu services  */}
        <div
          className={classes(
            openMega === 0
              ? ""
              : "opacity-0 translate-x-2/4 select-none pointer-events-none",
            "absolute top-0 right-0 w-full"
          )}
        >
          <div className="flex items-start gap-[51px] relative">
            <div className="w-[238px] min-w-[238px] py-8">
              <ul className="relative">
                <li
                  className={classes(
                    "bg-[#ECF2FF] dark:bg-[#10214B] w-full absolute right-0 z-0 h-[45px] rounded-md center-end"
                  )}
                  style={{
                    top: `calc(${
                      (100 / dataMenusMega?.services?.length + 1) * tabActive
                    }% + ${tabActive === 0 ? "0px" : "5px"})`,
                  }}
                >
                  <div className="w-3.5 h-3.5 bg-[#ECF2FF] dark:bg-[#10214B] rotate-45 -translate-x-2/4"></div>
                </li>
                {megaMenuList?.map((e, i) => (
                  <li
                    onMouseMove={() => {
                      setTabActive(i);
                    }}
                    key={e?.id}
                    className={classes(
                      "text-[#292929]",
                      i === tabActive
                        ? "dark:text-[#FFFFFF]"
                        : "dark:text-[#B2B2B2]",
                      "font-bold text-[19px] rounded-md h-[45px] px-4 mb-[17px] last:mb-0 cursor-pointer z-10 sticky center"
                    )}
                  >
                    {e?.title}
                  </li>
                ))}
              </ul>
            </div>
            {megaMenuList?.map((column, indexColumn) => (
              <ul
                key={column?.id}
                className={classes(
                  "grid grid-cols-12 absolute top-0 left-0 pl-5 pr-[255px] lg:pr-[289px] w-full",
                  tabActive === indexColumn
                    ? ""
                    : "opacity-0 -translate-x-2/4  select-none pointer-events-none"
                )}
              >
                {column?.children?.map((e, i) => (
                  <li
                    key={e?.id}
                    className={classes(
                      "col-span-4 flex flex-col gap-[18px] mb-[33px] last:mb-0"
                    )}
                  >
                    <div className="center gap-3">
                      {/* <div className="full-center bg-[#EAF2FF] dark:bg-[#1C2D57] rounded-[5px] w-[31px] h-[31px]">
                        <Image
                          src={e?.image}
                          alt={e?.title}
                          layout="fixed"
                          width={18}
                          height={16}
                        />
                      </div> */}
                      <div className="text-[#323232] dark:text-[#F6F6F6] font-bold">
                        {e?.title}
                      </div>
                      <IconBottom className="rotate-90" />
                    </div>
                    {e?.children?.length ? (
                      <ul className="max-h-[400px] overflow-auto none-scroll">
                        {e?.children?.map((item, indexItem) => (
                          <li
                            key={indexItem}
                            className="text-[#3E3E3E] hover:text-[#080808] dark:text-[#CBCBCB] dark:hover:text-[#fff] text-[15px] mb-[18px] last:mb-0 transition-all"
                          >
                            <Link
                              href={item?.slug || "#"}
                              className="center gap-1 group"
                            >
                              <i className="rounded-[2px] bg-primary w-0 group-hover:w-3.5 h-1 block opacity-85"></i>
                              {item?.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        {/* blog  */}
        <div
          className={classes(
            openMega === 1
              ? ""
              : "opacity-0 -translate-x-2/4 select-none pointer-events-none",
            "absolute top-0 right-0 w-full"
          )}
        >
          {loadingFetchData && (
            <div className="w-full h-full min-h-[260px] full-center">
              <ScaleLoader color="#666" />
            </div>
          )}
          {!loadingFetchData && (
            <div className="flex items-start gap-[51px] relative w-full">
              <div className="w-[238px] min-w-[238px] py-8">
                <ul className="relative">
                  <li
                    className={classes(
                      "bg-[#ECF2FF] dark:bg-[#10214B] w-full absolute right-0 z-0 h-[45px] rounded-md center-end"
                    )}
                    style={{
                      top: `calc(${
                        (100 / dataMenusMega?.blog?.length + 1) * tabActive
                      }% + ${tabActive === 0 ? "0px" : "5px"})`,
                    }}
                  >
                    <div className="w-3.5 h-3.5 bg-[#ECF2FF] dark:bg-[#10214B] rotate-45 -translate-x-2/4"></div>
                  </li>
                  {dataMenusMega?.blog?.map((e, i) => (
                    <li
                      onMouseMove={() => {
                        setTabActive(i);
                      }}
                      key={e?.id}
                      className={classes(
                        "text-[#292929]",
                        i === tabActive
                          ? "dark:text-[#FFFFFF]"
                          : "dark:text-[#B2B2B2]",
                        "font-bold text-[19px] rounded-md mb-[17px] last:mb-0 cursor-pointer z-10 sticky center"
                      )}
                    >
                      <Link
                        href={e?.href}
                        className="h-[45px] px-4 center w-full"
                      >
                        {e?.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              {dataMenusMega?.blog?.map((column, indexColumn) => (
                <div
                  key={indexColumn}
                  className={classes(
                    "absolute top-0 left-0 pl-5 w-full pr-[260px] lg:pr-[289px] pt-3",
                    tabActive === indexColumn
                      ? ""
                      : "opacity-0 -translate-x-2/4  select-none pointer-events-none"
                  )}
                >
                  <ul className="grid grid-cols-12 gap-3 lg:gap-[27px]">
                    {dataTabBlogs[column?.key]?.map((e, i) => (
                      <div key={i} className="col-span-4">
                        <CardLearn showDes={false} data={e} />
                      </div>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MegaMenu;
