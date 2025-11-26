import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import Home from "components/view/Home";
import serverFetcher from "hooks/useFetcher/serverFetcher";

function HomePage({ pageData, seoPage, sliderData }) {
  return (
    <MainLayout>
      <Home pageData={pageData?.data} sliderData={sliderData} />
      <SeoComponent seoPage={seoPage} pathAddress="" />
    </MainLayout>
  );
}

export default HomePage;

export const getStaticProps = async () => {
  return {
    props: {
      pageData: await serverFetcher.get("page/164"),
      seoPage: await serverFetcher.get("seo/164"),
      sliderData: await serverFetcher.get("theme-options/slider"),
    },
    revalidate: 30,
  };
};
