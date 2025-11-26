import { Menu, Transition } from "@headlessui/react";
import axios from "axios";
import useProfile from "hooks/apis/useProfile";
import classes from "hooks/classes";
import { headers } from "hooks/useFetcher/config";
import handelErrors from "hooks/useFetcher/handelErrors";
import dynamic from "next/dynamic";
import Image from "next/image";
import React, { Fragment, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { ScaleLoader } from "react-spinners";
import { actionChangeLogin } from "reduxStates/SettingSite/actions";

const IconSearch = dynamic(
  () => import("components/layout/MainLayout/icons/IconSearch.svg"),
  { ssr: false }
);
const IconLeft = dynamic(() => import("icons/IconLeft.svg"), { ssr: false });
const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);
/////
const getLabels = {
  null: "  نمایش براساس",
  cheap: "ارزان ترین",
  expensive: "گران ترین",
};

function ItemService({
  indexActive,
  i,
  indexCol,
  data,
  setItemSelect,
  itemSelect,
}) {
  const [loading, setLoading] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [sortType, setSortType] = useState(null); // State برای نوع سورت
  const [search, setSearch] = useState("");
  const [filtersCountry, setFiltersCountry] = useState([]);

  useEffect(() => {
    if (indexActive?.index === i && indexCol === indexActive?.indexCol) {
      const handelGetCuntry = async () => {
        try {
          setLoading(true);

          const res = await axios.get(
            `https://panel.ariapay.me/api/wordpress-v2/virtual-number/get-country?id=${data?.id}`,
            headers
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
  }, [indexActive, i, indexCol, data?.id]);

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

  return (
    <li
      className={classes(
        "border border-solid border-[#d8d8d8] dark:border-primaryLight group h-fit w-full mb-1 sm:mb-5 last:mb-0 col-span-12 sm:col-span-6 md:col-span-4 2md:col-span-3",
        itemSelect?.id === data?.id
          ? "bg-white shadow-[0px_20px_25px_rgba(0,0,0,0.1)] border-opacity-70 rounded-[10px]"
          : "hover:bg-white rounded-lg"
      )}
    >
      <button
        onClick={() => {
          if (typeof window != "undefined") {
            setItemSelect(data);

            const sectionCountry = document.querySelector("#section-country");
            if (sectionCountry) {
              const offset = 120;
              const elementPosition =
                sectionCountry.getBoundingClientRect().top + window.scrollY;
              const offsetPosition = elementPosition - offset;
              window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
              });
            }
          }
        }}
        className="center-between w-full pr-[18px] pl-2.5 h-[50px]"
      >
        <div className="center gap-2 text-sm text-[#444] dark:text-[#eee]">
          <Image
            src={data?.image}
            alt={data?.name_fa}
            layout="fixed"
            width={23}
            height={30}
          />
          {data?.name_fa}
        </div>
        <IconLeft
          className={classes(
            "opacity-80 scale-[0.8] group-hover:-translate-x-0.5 dark:[&>path]:stroke-[#eee]",
            itemSelect?.id === data?.id ? "-rotate-90" : ""
          )}
        />
      </button>
    </li>
  );
}

export default ItemService;
