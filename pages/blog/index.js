import Breadcrumb from "components/common/Breadcrumb";
import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import BlogsPage from "components/view/Blogs";
import serverFetcher from "hooks/useFetcher/serverFetcher";

function Blogs({ seoPage, pageData }) {
  return (
    <MainLayout>
      <Breadcrumb list={[{ text: "بلاگ آریاپی", href: "#" }]} />
      <BlogsPage pageData={pageData} />
      <SeoComponent seoPage={seoPage} pathAddress="blog" />
    </MainLayout>
  );
}

export default Blogs;

export const getStaticProps = async () => {
  return {
    props: {
      seoPage: await serverFetcher.get(`seo/197`),
      pageData: {
        banners: await serverFetcher.get("list/blog?per_page=3"),
        categoryList: await serverFetcher.get("categories/category-blog"),
      },
    },
    revalidate: 30,
  };
};
