import { Fragment, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import dynamic from "next/dynamic";

const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);

const people = [
  { name: "موضوع را انتخاب نمایید" },
  { name: "Arlene Mccoy" },
  { name: "Devon Webb" },
  { name: "Tom Cook" },
  { name: "Tanya Fox" },
  { name: "Hellen Schmidt" },
];

export default function Select() {
  const [selected, setSelected] = useState(people[0]);

  return (
    <Listbox value={selected} onChange={setSelected}>
      <div className="relative z-10 w-full sm:max-w-[437px]">
        <div className="text-[#242424] dark:text-[#E9E9E9] text-[15px] mb-1.5">
          موضوع
        </div>
        <Listbox.Button className="relative rounded-md lg:rounded-[8px] border border-solid border-[#D6D6D6] hover:border-[#b4b4b4] dark:border-[#787878] h-[45px] sm:h-12 lg:h-[56px] sm:text-[15px]  center-between px-3 sm:px-3.5 w-full text-sm sm:text-base">
          <span className="block truncate text-[#434343] dark:text-[#fff]">
            {selected.name}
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
            {people.map((person, personIdx) => (
              <Listbox.Option
                key={personIdx}
                className={({ active }) =>
                  `relative cursor-pointer hover:bg-[#f5f5f5] dark:hover:bg-[#081841]  select-none py-2 pl-10 pr-4 z-10`
                }
                value={person}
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
