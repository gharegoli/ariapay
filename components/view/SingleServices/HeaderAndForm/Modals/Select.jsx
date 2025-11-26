import { Fragment, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import dynamic from "next/dynamic";

const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);

export default function Select({ label, value, onChange, list }) {
  return (
    <Listbox value={value} onChange={onChange}>
      <div className="relative z-10 w-full">
        <label
          htmlFor="telegram_id"
          className="text-sm text-[#242424] mb-[7px] block"
        >
          {label}
        </label>
        <Listbox.Button className="relative rounded-md lg:rounded-[8px] border border-solid border-[#D6D6D6] hover:border-[#b4b4b4] dark:border-[#787878] h-[45px] sm:h-12 lg:h-[58px] sm:text-[15px]  center-between px-3 sm:px-3.5 w-full text-sm sm:text-base">
          <span className="block truncate text-[#434343] dark:text-[#fff]">
            {value?.label}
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
          <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base sm:text-sm shadow-medium z-10 light-scroll">
            {list?.map((e, i) => (
              <Listbox.Option
                key={i}
                className={({ active }) =>
                  `relative cursor-pointer hover:bg-[#f5f5f5] dark:hover:bg-[#081841]  select-none py-2 pl-10 pr-4 z-10`
                }
                value={e}
              >
                <span className={`block truncate dark:text-[#f5f5f5]`}>
                  {e?.label}
                </span>
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  );
}
