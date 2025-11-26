import { useEffect, useState } from "react";
import Nav from "../Nav";
import dynamic from "next/dynamic";
import useFetcher from "hooks/useFetcher";
const Menu = dynamic(() => import("../Menu"), { ssr: false });

function MenuAndNav() {
  const [openMenu, setOpenMenu] = useState(false);
  const [megaMenuList, setMegaMenuList] = useState([]);
  const { get } = useFetcher();

  useEffect(() => {
    const handelGet = async () => {
      get(`menus/main-menu`, (res) => {
        const newFormat = res?.data?.data;
        setMegaMenuList(newFormat);
        localStorage.setItem(
          "megaMenuList",
          JSON.stringify({ created_at: new Date(), data: res?.data?.data })
        );
      });
    };

    if (!localStorage.getItem("megaMenuList")) handelGet();
    else {
      const data = JSON.parse(localStorage.getItem("megaMenuList"));

      const inputDate = new Date(data?.created_at);
      const currentDate = new Date();
      const differenceInMillis = currentDate - inputDate;
      const differenceInHours = differenceInMillis / (1000 * 60 * 60);

      if (differenceInHours > 24) {
        handelGet();
      } else {
        setMegaMenuList(data?.data);
      }
    }
  }, []);

  return (
    <>
      <Nav setOpenMenu={setOpenMenu} megaMenuList={megaMenuList} />
      <Menu setOpen={setOpenMenu} open={openMenu} megaMenuList={megaMenuList} />
    </>
  );
}

export default MenuAndNav;
