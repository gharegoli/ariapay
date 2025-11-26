import { Fragment, useEffect, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import dynamic from "next/dynamic";
import axios from "axios";
import useFetcherPanel from "hooks/useFetcher/useFetcherPanel";
import classes from "hooks/classes";

const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);

const people = [
  { name: "Wade Cooper" },
  { name: "Arlene Mccoy" },
  { name: "Devon Webb" },
  { name: "Tom Cook" },
  { name: "Tanya Fox" },
  { name: "Hellen Schmidt" },
];

export default function Select({ selected, setSelected }) {
  const [list, setList] = useState([]);
  const { get } = useFetcherPanel();

  useEffect(() => {
    const handelGet = async () => {
      try {
        const res = await get("telegram-premium");

        setList(res?.data);
        setSelected(res?.data[0]);
      } catch (err) {}
    };

    handelGet();
  }, []);

  console.log("list,", list);

  return (
    <Listbox value={selected} onChange={setSelected}>
      <div className="relative z-10 w-full sm:max-w-[437px]">
        <Listbox.Button className="relative rounded-md lg:rounded-lg bg-[#F6F6F9] hover:bg-[#e7e7e9] dark:bg-[#0D2050] dark:hover:bg-[#081841] h-[45px] sm:h-12 lg:h-[63px] sm:text-[17px]  center-between px-3 sm:px-3.5 w-full text-sm sm:text-base">
          <span className="block truncate text-[#2B2020] dark:text-[#fff]">
            {selected?.name}
          </span>
          <IconBottom
            aria-hidden="true"
            className="dark:[&>path]:stroke-[#fff]"
          />
        </Listbox.Button>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base sm:text-sm shadow-medium z-10">
            {list?.map((person, personIdx) => (
              <Listbox.Option
                key={person?.id}
                className={classes(
                  `relative cursor-pointer hover:bg-[#f5f5f5] dark:hover:bg-[#081841]  select-none py-2 pl-10 pr-4 z-10`,
                  person?.status === 0 ? "opacity-60" : ""
                )}
                value={person}
                disabled={person?.status === 0}
              >
                <span className={`block truncate dark:text-[#f5f5f5]`}>
                  {person.name}
                </span>
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  );
}
