import dynamic from "next/dynamic";

const IconUser = dynamic(() => import("icons/IconUser.svg"), { ssr: false });

export const dataForm = [
  {
    icon: <IconUser className="dark:[&>*]:stroke-[#CCCCCC]" />,
    label: "نام و نام خانوادگی",
    placeholder: "نام و نام خانوادگی خود را وارد نمایید...",
    id: "username",
  },
  {
    icon: <IconUser className="dark:[&>*]:stroke-[#CCCCCC]" />,
    label: "ایمیل",
    placeholder: "ایمیل خود را وارد نمایید...",
    id: "email",
  },
  {
    icon: <IconUser className="dark:[&>*]:stroke-[#CCCCCC]" />,
    label: "شماره تماس",
    placeholder: "شماره تماس خود را وارد نمایید...",
    id: "phone",
  },
];
