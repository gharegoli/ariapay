import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import LearnsPage from "components/view/Learns";
import serverFetcher from "hooks/useFetcher/serverFetcher";

function Learns({ seoPage }) {
  return (
    <MainLayout>
      <LearnsPage />
      <SeoComponent seoPage={seoPage} pathAddress="trainings" />
    </MainLayout>
  );
}

export default Learns;

export const getStaticProps = async () => {
  return {
    props: {
      seoPage: await serverFetcher.get(`seo/13534`),
    },
    revalidate: 30,
  };
};
