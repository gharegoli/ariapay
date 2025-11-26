import Breadcrumb from "components/common/Breadcrumb";
import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import NewsCategoryPage from "components/view/NewsCategory";
import serverFetcher from "hooks/useFetcher/serverFetcher";

function NewsCategory({ pageData }) {
  return (
    <MainLayout>
      <Breadcrumb
        list={[
          {
            text: "اخبار آریاپی",
            href: "/news",
          },
          {
            text: "لیست اخبار",
            href: "#",
          },
        ]}
      />
      <NewsCategoryPage data={pageData?.data} />
      <SeoComponent pathAddress="news/list" />
    </MainLayout>
  );
}

export default NewsCategory;

export const getStaticProps = async () => {
  return {
    props: {
      pageData: await serverFetcher.get("list/news"),
    },
  };
};
