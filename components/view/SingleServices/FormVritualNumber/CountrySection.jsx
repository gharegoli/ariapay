import { Menu, Transition } from "@headlessui/react";
import axios from "axios";
import useProfile from "hooks/apis/useProfile";
import classes from "hooks/classes";
import { getCookie } from "hooks/useCookie";
import { headers } from "hooks/useFetcher/config";
import handelErrors from "hooks/useFetcher/handelErrors";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Fragment, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { ScaleLoader } from "react-spinners";
import { actionChangeLogin } from "reduxStates/SettingSite/actions";
const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);

const IconSearch = dynamic(
  () => import("components/layout/MainLayout/icons/IconSearch.svg"),
  { ssr: false }
);

const IconStarOutline = dynamic(
  () => import("components/common/FaqsAndComments/icons/IconStarOutline.svg"),
  { ssr: false }
);

const getLabels = {
  null: "  نمایش براساس",
  cheap: "ارزان ترین",
  expensive: "گران ترین",
};

function CountrySection({ itemSelect, setSelectData }) {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [sortType, setSortType] = useState(null); // State برای نوع سورت
  const [filtersCountry, setFiltersCountry] = useState([]);
  const { userData } = useProfile();
  const dispatch = useDispatch();

  useEffect(() => {
    if (itemSelect?.id) {
      const handelGetCuntry = async () => {
        try {
          setLoading(true);

          const res = await axios.get(
            `https://panel.ariapay.me/api/wordpress-v2/virtual-number/get-country?id=${itemSelect?.id}`,
            {
              headers: {
                Accept: "application/json",
                "Content-type": "application/json",
                authorization: "Bearer " + getCookie("token"),
              },
            }
          );

          if (res?.status === 200) {
            setCountryList(res?.data?.data);
          }
          setLoading(false);
        } catch (error) {
          handelErrors(error?.response);
          setLoading(false);
        }
      };

      handelGetCuntry();
    }
  }, [itemSelect]);

  useEffect(() => {
    if (!countryList) return [];

    const sortedCountries = [...countryList]; // کپی از لیست کشورهای فعلی
    if (sortType === "cheap") {
      sortedCountries.sort((a, b) => a.price - b.price); // سورت بر اساس قیمت ارزان‌ترین
    } else if (sortType === "expensive") {
      sortedCountries.sort((a, b) => b.price - a.price); // سورت بر اساس قیمت گران‌ترین
    }

    const filteredData = sortedCountries?.filter(
      (item) =>
        item?.fa_name?.toLowerCase().includes(search.toLowerCase()) ||
        item?.en_name?.toLowerCase().includes(search.toLowerCase()) // فرض بر این است که هر آیتم دارای فیلدی به نام name باشد
    );

    setFiltersCountry(filteredData);
  }, [countryList, search, sortType]);

  if (!itemSelect?.id) return null;

  return (
    <div
      className="bg-white rounded-lg shadow-[0px_7px_44px_0px_#00000012] py-7 mb-10 my-8 sm:my-16  px-7"
      id="section-country"
    >
      <div className="flex items-start sm:items-center justify-between mb-5 flex-col sm:flex-row gap-y-4">
        <div className="font-semibold text-xl sm:text-2xl text-title">
          لیست کشور ها از سرویس {itemSelect?.name_fa}
        </div>
        <div className="border border-solid border-[#9999999f] rounded-lg w-full sm:max-w-[320px] h-[45px] center gap-2 px-4">
          <IconSearch className="scale-90 dark:[&>*]:stroke-[#fff]" />
          <input
            type="text"
            placeholder="جستجو..."
            className="w-full h-full bg-transparent border-none outline-none font-normal text-[15px] text-[#000] dark:text-[#f5f5f5]"
            value={search}
            onChange={(event) => setSearch(event?.target?.value)}
          />
        </div>
        {/* <Menu as="div" className="relative inline-block text-left w-full min-w-max">
            <div>
              <Menu.Button className="border border-solid border-[#99999956] rounded-md max-w-full h-[38px] center gap-1 pl-2 pr-2.5 font-normal text-[12px] dark:text-[#eee] text-[#646464] center-between w-full">
                {getLabels[sortType]}
                <IconBottom className="scale-75" />
              </Menu.Button>
            </div>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute right-0 mt-2 w-full origin-top-right rounded-md bg-white shadow-lg py-0.5">
                <Menu.Item>
                  <button
                    className={`dark:text-[#eee] text-[#444] font-normal text-xs block px-3 py-1.5 hover:bg-[#f5f5f5] w-full text-start ${
                      sortType === null ? "font-bold" : ""
                    }`}
                    onClick={() => setSortType(null)}
                  >
                    نمایش براساس
                  </button>
                </Menu.Item>
                <Menu.Item>
                  <button
                    className={`dark:text-[#eee] text-[#444] font-normal text-xs block px-3 py-1.5 hover:bg-[#f5f5f5] w-full text-start ${
                      sortType === "cheap" ? "font-bold" : ""
                    }`}
                    onClick={() => setSortType("cheap")}
                  >
                    ارزان ترین
                  </button>
                </Menu.Item>
                <Menu.Item>
                  <button
                    className={`dark:text-[#eee] text-[#444] font-normal text-xs block px-3 py-1.5 hover:bg-[#f5f5f5] w-full text-start ${
                      sortType === "expensive" ? "font-bold" : ""
                    }`}
                    onClick={() => setSortType("expensive")}
                  >
                    گران ترین
                  </button>
                </Menu.Item>
              </Menu.Items>
            </Transition>
          </Menu> */}
      </div>
      {!loading && (
        <div className="">
          <div
            className={classes(
              "pb-5 light-scroll overflow-auto max-h-[380px] sm:max-h-[375px]"
            )}
          >
            <ul className="grid grid-cols-12">
              {filtersCountry?.map((e) => (
                <li
                  key={e?.id}
                  className="mb-1 col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3"
                >
                  <button
                    onClick={() => {
                      if (!userData) return dispatch(actionChangeLogin(true));

                      setSelectData({
                        open: true,
                        dataCountry: e,
                        dataSelect: itemSelect,
                      });
                    }}
                    className="center-between pr-6 pl-5 py-3 hover:bg-[#f5f5f5] dark:hover:bg-primaryLight w-full place-content-center"
                  >
                    <div className="">
                      <div className="center gap-1.5 text-[12px] text-[#444] dark:text-[#eee] text-start">
                        <Image
                          src={e?.image}
                          layout="fixed"
                          width={17}
                          height={17}
                          alt={e?.fa_name}
                          className="rounded-full min-w-5 min-h-5 object-cover"
                        />
                        {e?.fa_name}
                        {e?.special && (
                          <IconStarOutline className="scale-[0.5] -mr-1.5" />
                        )}
                      </div>
                      <div className="mt-1.5 center gap-2">
                        <div className="center text-[12px] text-[#555] dark:text-[#eee] ">
                          قیمت: {e?.price}{" "}
                          <span className="text-[10px] mr-0.5">ت</span>
                        </div>
                        <div className="center text-[12px] text-[#555] dark:text-[#eee] ">
                          تعداد: {e?.country_num}{" "}
                          <span className="text-[10px] mr-0.5">عدد</span>
                        </div>
                      </div>
                    </div>

                    <div className="full-center  col-span-2">
                      <div className="full-center bg-primary text-[#fff] text-[12px] rounded-md px-3 h-[29px]">
                        سفارش
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {loading && (
        <div className="w-full h-[350px] full-center mr-2">
          <div className="dark:hidden">
            <ScaleLoader color="#444" />
          </div>
          <ScaleLoader color="#fff" className="hidden dark:block" />
        </div>
      )}
    </div>
  );
}

export default CountrySection;
