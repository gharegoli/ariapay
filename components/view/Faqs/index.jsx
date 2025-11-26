import Breadcrumb from "components/common/Breadcrumb";
import Header from "./Header";
import Main from "./Main";
import BannerContact from "./BannerContact";

function FaqsPage() {
  return (
    <>
      <Breadcrumb
        list={[
          {
            text: "سوالات متداول",
            href: "#",
          },
        ]}
      />
      <Header />
      <Main />
      <BannerContact />
    </>
  );
}

export default FaqsPage;
