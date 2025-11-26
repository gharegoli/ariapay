import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import SingleLearnPage from "components/view/SingleLearn";
import { pageTypesRoutes } from "configs";
import serverFetcher from "hooks/useFetcher/serverFetcher";
import { useRouter } from "next/router";

function SingleLearn({ pageData, seoPage }) {
  const {query} = useRouter()
  console.log("pageData=>", pageData);

  return (
    <MainLayout>
      <SingleLearnPage data={pageData?.data} />
      <SeoComponent seoPage={seoPage} pathAddress={`trainings/${query?.slug}`} />
    </MainLayout>
  );
}

export default SingleLearn;

export const getStaticPaths = async () => {
  const list = await serverFetcher.get("list/trainings?per_page=10");

  const paths = list?.data?.posts.map((post) => {
    const link = post?.link;
    const slug = link.split("/").filter(Boolean).pop();

    const path = slug.endsWith("/") ? slug.slice(0, -1) : slug;
    return {
      params: {
        slug: path,
      },
    };
  });
  return {
    paths,
    fallback: "blocking",
  };
};

export const getStaticProps = async ({ params }) => {
  const pageData = await serverFetcher.get(`page/learn/${params?.slug}`);

  if (!pageData?.data || pageData?.data?.type !== "trainings") {
    return {
      redirect: {
        permanent: false,
        destination: "/404",
      },
    };
  }

  return {
    props: {
      pageData,
      seoPage: await serverFetcher.get(`seo/${pageData?.data?.id}`),
    },
    revalidate: 500,
  };
};
