import dynamic from "next/dynamic";
import MenuAndNav from "./MenuAndNav";
import useProfile from "hooks/apis/useProfile";
import { useEffect } from "react";
import { checkCookie } from "hooks/useCookie";
const Footer = dynamic(() => import("./Footer"), { ssr: false });
const ModalLogin = dynamic(() => import("components/common/ModalLogin"), {
  ssr: false,
});

function MainLayout({ children }) {
  const { handelGetProfile } = useProfile();

  useEffect(() => {
    if (checkCookie("token")) handelGetProfile();
  }, []);

  return (
    <>
      <MenuAndNav />
      {children}
      <Footer />
      <ModalLogin />
    </>
  );
}

export default MainLayout;
