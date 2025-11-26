import { Menu, Transition } from "@headlessui/react";
import axios from "axios";
import useProfile from "hooks/apis/useProfile";
import { getCookie } from "hooks/useCookie";
import handelErrors from "hooks/useFetcher/handelErrors";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

const IconUser = dynamic(
  () => import("components/layout/MainLayout/icons/IconUser.svg"),
  { ssr: false }
);
const IconLogout = dynamic(
  () => import("components/layout/MainLayout/icons/IconLogout.svg"),
  { ssr: false }
);
const IconWallet = dynamic(
  () => import("components/layout/MainLayout/icons/IconWallet.svg"),
  { ssr: false }
);
const IconUser2 = dynamic(
  () => import("components/layout/MainLayout/icons/IconUser2.svg"),
  { ssr: false }
);
const IconChat = dynamic(
  () => import("components/layout/MainLayout/icons/IconChat.svg"),
  { ssr: false }
);

export default function UserMenu() {
  const { userData, handelLogout } = useProfile();

  // const handelCheckLoginPanel = async (type) => {
  //   try {
  //     const res = await axios.get(
  //       "",
  //       {
  //         params: {
  //           type,
  //           token: getCookie("token"),
  //         },
  //       }
  //     );

  //     if (res?.status !== 200) {
  //       handelErrors(res);
  //     }
  //   } catch (err) {
  //     handelErrors(err?.response);
  //   }
  // };

  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <Menu.Button className="full-center gap-2 text-[#fff] bg-[#2860E6] w-10 h-10 hover:opacity-80 glass rounded-full">
          <IconUser />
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
        <Menu.Items className="absolute left-0 mt-2 w-56 origin-top-right rounded-md bg-white border border-solid border-[#99999900] outline-none shadow-[0px_10px_20px_rgba(0,0,0,0.3)]">
          <div className="px-1 py-1 ">
            <Menu.Item>
              <Link
                href={`https://panel.ariapay.me/redirect-to-panel?type=profile&token=${getCookie(
                  "token"
                )}`}
                className={`group flex w-full items-center rounded-md px-2 py-2 gap-2 text-sm hover:opacity-80`}
              >
                <Image
                  src={userData?.image}
                  alt={userData?.name + " " + userData?.family}
                  layout="fixed"
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                {userData?.name + " " + userData?.family}
              </Link>
            </Menu.Item>
            <Menu.Item>
              <Link
                href={`https://panel.ariapay.me/redirect-to-panel?type=add-found&token=${getCookie(
                  "token"
                )}`}
                className={`group flex w-full items-center rounded-md px-2 py-2 gap-[3px] text-sm hover:opacity-80`}
              >
                <IconWallet className="[&>*]:stroke-title scale-75" />
                موجودی: {"  "}
                {Number(userData?.wallet)?.toLocaleString()}
                <span className="text-[11px] opacity-65">تومان</span>
              </Link>
            </Menu.Item>
            <Menu.Item>
              <Link
                href={`https://panel.ariapay.me/redirect-to-panel?type=profile&token=${getCookie(
                  "token"
                )}`}
                className={`group flex w-full items-center rounded-md px-2 py-2 gap-0 text-sm hover:opacity-80`}
              >
                <IconUser2 className="[&>*]:stroke-title scale-75" />
                حساب کاربری
              </Link>
            </Menu.Item>

            <Menu.Item>
              <Link
                href={`https://panel.ariapay.me/redirect-to-panel?type=orders&token=${getCookie(
                  "token"
                )}`}
                className={`group flex w-full items-center rounded-md px-2 py-2 gap-0 text-sm hover:opacity-80`}
              >
                <IconUser2 className="[&>*]:stroke-title scale-75" />
                لیست سفارشات
              </Link>
            </Menu.Item>
            <Menu.Item>
              <Link
                href={`https://panel.ariapay.me/redirect-to-panel?type=tickets&token=${getCookie(
                  "token"
                )}`}
                className={`group flex w-full items-center rounded-md px-2 py-2 gap-0 text-sm hover:opacity-80`}
              >
                <IconChat className="[&>*]:stroke-title scale-75" />
                تیکت ها
              </Link>
            </Menu.Item>
            <Menu.Item>
              <button
                onClick={handelLogout}
                className={`group flex w-full items-center rounded-md px-2 py-2 gap-0 text-sm hover:opacity-80`}
              >
                <IconLogout className="[&>*]:stroke-title scale-75" />
                خروج
              </button>
            </Menu.Item>
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
}

function EditInactiveIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 13V16H7L16 7L13 4L4 13Z"
        fill="#EDE9FE"
        stroke="#A78BFA"
        strokeWidth="2"
      />
    </svg>
  );
}

function EditActiveIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 13V16H7L16 7L13 4L4 13Z"
        fill="#8B5CF6"
        stroke="#C4B5FD"
        strokeWidth="2"
      />
    </svg>
  );
}

function DuplicateInactiveIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 4H12V12H4V4Z"
        fill="#EDE9FE"
        stroke="#A78BFA"
        strokeWidth="2"
      />
      <path
        d="M8 8H16V16H8V8Z"
        fill="#EDE9FE"
        stroke="#A78BFA"
        strokeWidth="2"
      />
    </svg>
  );
}

function DuplicateActiveIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 4H12V12H4V4Z"
        fill="#8B5CF6"
        stroke="#C4B5FD"
        strokeWidth="2"
      />
      <path
        d="M8 8H16V16H8V8Z"
        fill="#8B5CF6"
        stroke="#C4B5FD"
        strokeWidth="2"
      />
    </svg>
  );
}

function ArchiveInactiveIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="5"
        y="8"
        width="10"
        height="8"
        fill="#EDE9FE"
        stroke="#A78BFA"
        strokeWidth="2"
      />
      <rect
        x="4"
        y="4"
        width="12"
        height="4"
        fill="#EDE9FE"
        stroke="#A78BFA"
        strokeWidth="2"
      />
      <path d="M8 12H12" stroke="#A78BFA" strokeWidth="2" />
    </svg>
  );
}

function ArchiveActiveIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="5"
        y="8"
        width="10"
        height="8"
        fill="#8B5CF6"
        stroke="#C4B5FD"
        strokeWidth="2"
      />
      <rect
        x="4"
        y="4"
        width="12"
        height="4"
        fill="#8B5CF6"
        stroke="#C4B5FD"
        strokeWidth="2"
      />
      <path d="M8 12H12" stroke="#A78BFA" strokeWidth="2" />
    </svg>
  );
}

function MoveInactiveIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M10 4H16V10" stroke="#A78BFA" strokeWidth="2" />
      <path d="M16 4L8 12" stroke="#A78BFA" strokeWidth="2" />
      <path d="M8 6H4V16H14V12" stroke="#A78BFA" strokeWidth="2" />
    </svg>
  );
}

function MoveActiveIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M10 4H16V10" stroke="#C4B5FD" strokeWidth="2" />
      <path d="M16 4L8 12" stroke="#C4B5FD" strokeWidth="2" />
      <path d="M8 6H4V16H14V12" stroke="#C4B5FD" strokeWidth="2" />
    </svg>
  );
}

function DeleteInactiveIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="5"
        y="6"
        width="10"
        height="10"
        fill="#EDE9FE"
        stroke="#A78BFA"
        strokeWidth="2"
      />
      <path d="M3 6H17" stroke="#A78BFA" strokeWidth="2" />
      <path d="M8 6V4H12V6" stroke="#A78BFA" strokeWidth="2" />
    </svg>
  );
}

function DeleteActiveIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="5"
        y="6"
        width="10"
        height="10"
        fill="#8B5CF6"
        stroke="#C4B5FD"
        strokeWidth="2"
      />
      <path d="M3 6H17" stroke="#C4B5FD" strokeWidth="2" />
      <path d="M8 6V4H12V6" stroke="#C4B5FD" strokeWidth="2" />
    </svg>
  );
}
