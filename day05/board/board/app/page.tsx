import Link from "next/link";
import Boards from "./Boards";

const Home = () => {
  return (
    <>
      <section
        className={`w-full max-w-6xl h-fit px-30 mx-auto mt-20 mb-10 flex flex-col gap-y-10`}
      >
        <h2
          className={`text-fuchsia-400 text-6xl font-bold text-nowrap pointer-events-none`}
        >
          방명록 페이지
        </h2>
        <Link
          href={`/add`}
          className={`self-end text-purple-900 text-2xl font-bold border-2 border-purple-700 rounded-lg bg-purple-100 px-7 py-3 text-nowrap`}
        >
          방명록 작성
        </Link>
      </section>
      <hr className={`border-2`} />
      <section
        className={`w-full max-w-5xl h-fit px-15 mt-20 mx-auto flex flex-col gap-y-5`}
      >
        <Boards />
      </section>
    </>
  );
};

export default Home;
