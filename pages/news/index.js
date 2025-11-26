import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import NewsPage from "components/view/News";
import serverFetcher from "hooks/useFetcher/serverFetcher";

function News({ pageData, seoPage }) {
  console.log("pageData-<", pageData);

  return (
    <MainLayout>
      <NewsPage
        topNews={pageData?.topNews}
        categoryList={pageData?.categoryList?.data}
      />
      <SeoComponent seoPage={seoPage} pathAddress="news" />
    </MainLayout>
  );
}

export default News;

export const getStaticProps = async () => {
  return {
    props: {
      pageData: {
        topNews: await serverFetcher.get("random/news?per_page=6"),
        categoryList: await serverFetcher.get("categories/category-blog"),
      },
      seoPage: await serverFetcher.get("seo/4002"),
    },
  };
};
