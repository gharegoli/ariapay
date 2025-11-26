import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import FaqsPage from "components/view/Faqs";
import serverFetcher from "hooks/useFetcher/serverFetcher";

function Faqs({ seoPage }) {
  return (
    <MainLayout>
      <FaqsPage />
      <SeoComponent seoPage={seoPage} pathAddress="faqs" />
    </MainLayout>
  );
}

export default Faqs;

export const getStaticProps = async () => {
  return {
    props: {
      seoPage: await serverFetcher.get(`seo/229`),
    },
    revalidate: 30,
  };
};
