import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import AboutUsPage from "components/view/AboutUs";
import serverFetcher from "hooks/useFetcher/serverFetcher";

function AboutUs({ seoPage, pageData }) {
  console.log("pageData=>", pageData);

  return (
    <MainLayout>
      <AboutUsPage data={pageData?.data} />
      <SeoComponent seoPage={seoPage} pathAddress="about-us" />
    </MainLayout>
  );
}

export default AboutUs;

export const getStaticProps = async () => {
  return {
    props: {
      seoPage: await serverFetcher.get(`seo/7`),
      pageData: await serverFetcher.get("page/about-us"),
    },
    revalidate: 30,
  };
};
