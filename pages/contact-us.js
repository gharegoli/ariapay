import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import ContactUsPage from "components/view/ContactUs";
import serverFetcher from "hooks/useFetcher/serverFetcher";

function ContactUs({ seoPage }) {
  return (
    <MainLayout>
      <ContactUsPage />
      <SeoComponent seoPage={seoPage} pathAddress="contact-us" />
    </MainLayout>
  );
}

export default ContactUs;

export const getStaticProps = async () => {
  return {
    props: {
      seoPage: await serverFetcher.get(`seo/10`),
    },
    revalidate: 30,
  };
};
