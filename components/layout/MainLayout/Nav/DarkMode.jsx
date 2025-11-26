import { useState } from "react";
import { Switch } from "@headlessui/react";
import dynamic from "next/dynamic";
const IconDarkmode = dynamic(
  () => import("components/layout/MainLayout/icons/IconDarkmode.svg"),
  { ssr: false }
);

export const handelChangeTheme = () => {
  if (document.querySelector("body").classList.contains("dark")) {
    localStorage.setItem("theme", "light");
    document.querySelector("body")?.setAttribute("data-theme", "light");
    document.querySelector("body")?.classList?.add("light");
    document.querySelector("body")?.classList?.remove("dark");
  } else {
    localStorage.setItem("theme", "dark");
    document.querySelector("body")?.setAttribute("data-theme", "dark");
    document.querySelector("body")?.classList?.remove("light");
    document.querySelector("body")?.classList?.add("dark");
  }
};

export default function DarkMode() {
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="flex items-center justify-between sm:justify-center w-full sm:w-[176px] h-12 rounded-lg border border-solid border-[#E2E2E2] gap-[15px] text-sm dark:border-none dark:bg-[#112B6D] dark:text-[#E1E1E1] px-4 sm:px-0">
      <div className="center gap-[15px]">
        <IconDarkmode />
        حالت تیره
      </div>
      <Switch
        title="دارک مود"
        aria-label="دارک مود"
        checked={enabled}
        onChange={() => {
          handelChangeTheme();
          setEnabled((c) => !c);
        }}
        className={`${enabled ? "bg-teal-900" : "bg-teal-700"}
          relative inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2  focus-visible:ring-white/75 bg-[#9E9E9E]  dark:bg-[#3EB68F] group`}
      >
        <span
          aria-hidden="true"
          className={`${enabled ? "-translate-x-[18px]" : "-translate-x-0.5"}
            pointer-events-none inline-block h-[16px] w-[16px] transform rounded-full bg-[#fff] shadow-lg ring-0 transition duration-200 ease-in-out shadow:[0px_0px_47px_0px_#00000014] translate-y-[2px] full-center`}
        />
      </Switch>
    </div>
  );
}
