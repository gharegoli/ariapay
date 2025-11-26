import Breadcrumb from "components/common/Breadcrumb";
import Header from "./Header";
import Form from "./Form";
import Map from "./Map";

function ContactUsPage() {
  return (
    <>
      <Breadcrumb
        list={[
          {
            text: "ارتباط باما",
            href: "#",
          },
        ]}
      />
      <Header />
      <Form />
      <Map />
    </>
  );
}

export default ContactUsPage;
