import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import SingleServicesPage from "components/view/SingleServices";
import serverFetcher from "hooks/useFetcher/serverFetcher";
import { useRouter } from "next/router";

export function getSlug(url) {
  const parsedUrl = new URL(url);
  const pathSegments = parsedUrl.pathname.split("/");
  const slug = pathSegments.filter((segment) => segment).pop();
  return slug;
}

function SingleServices({ pageData, seoPage }) {
  const {
    query: { slug },
  } = useRouter();

  return (
    <MainLayout>
      <SingleServicesPage pageData={pageData?.data} />
      <SeoComponent seoPage={seoPage} pathAddress={slug} />
    </MainLayout>
  );
}

export default SingleServices;

// export const getStaticPaths = async () => {
//   try {
//     const res = await serverFetcher.get("theme-options/service");
//     const posts = res?.data?.data;
//     const paths = posts?.map((e) => {
//       const slug = getSlug(e?.link_service);
//       const path = slug.endsWith("/") ? slug.slice(0, -1) : slug;

//       return {
//         params: {
//           slug: path,
//         },
//       };
//     });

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

export const getServerSideProps = async ({ params, req, res }) => {
  const pageData = await serverFetcher.get(`page/${params?.slug}`);

  if (!pageData?.data || pageData?.data?.type !== "page") {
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
    // revalidate: 10,
  };
};
