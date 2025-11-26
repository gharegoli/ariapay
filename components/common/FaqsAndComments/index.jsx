import useSWR from "swr";
import Comments from "./Comments";
import Faqs from "./Faqs";
import useFetcher from "hooks/useFetcher";

function FaqsAndComments({ id_page = "10944", comments, sendComment = false }) {
  const { get } = useFetcher();
  const { data } = useSWR(`faq/${id_page}`, get);

  return (
    <main className="container grid grid-cols-9 mt-16 sm:mt-20 gap-y-12">
      <section className="col-span-9 lg:col-span-5 lg:pl-[33px] fade-in">
        <Faqs list={data} />
      </section>
      <section className="col-span-9 lg:col-span-4 fade-in">
        <Comments
          comments={comments}
          sendComment={sendComment}
          post_id={id_page}
        />
      </section>
    </main>
  );
}

export default FaqsAndComments;
