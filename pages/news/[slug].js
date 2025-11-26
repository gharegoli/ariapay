import Breadcrumb from "components/common/Breadcrumb";
import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import SingleNewsPage from "components/view/SingleNews";
import { pageTypesRoutes } from "configs";
import serverFetcher from "hooks/useFetcher/serverFetcher";
import { useRouter } from "next/router";

function SingleNews({ pageData, seoPage }) {
  const {query} = useRouter()
  console.log("pageData=>", pageData);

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
            href: "/news/list",
          },
          {
            text: pageData?.data?.title,
            href: "#",
          },
        ]}
      />
      <SingleNewsPage data={pageData?.data} />
      <SeoComponent seoPage={seoPage} pathAddress={`news/${query?.slug}`} />
    </MainLayout>
  );
}

export default SingleNews;

// export const getStaticPaths = async () => {
//   try {
//     const res = await serverFetcher.get("list/news?per_page=60");
//     const posts = res?.data?.posts;
//     const paths = posts?.map((e) => ({
//       params: {
//         slug: e?.link,
//       },
//     }));

//     return {
//       paths,
//       fallback: "blocking",
//     };
//   } catch (err) {
//     return {
//       paths: [],
//       fallback: "blocking",
//     };
//   }
// };

export const getStaticPaths = async () => {
  const list = await serverFetcher.get("list/news?per_page=10");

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
  const pageData = await serverFetcher.get(`page/news/${params?.slug}`);

  if (!pageData?.data || pageData?.data?.type !== "news") {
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
