import Link from "next/link";

type TUser = { id: number; menu: string; date: string };

const Home = async () => {
  const menus = await fetch(`http://localhost:3001/donchicken`, {
    cache: `reload`,
  }).then((res) => res.json());

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className={`text-black text-2xl font-bold`}>MySite</div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="아이디"
              className="h-9 w-40 rounded-lg border border-gray-300 px-3 text-gray-700 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <input
              type="password"
              placeholder="비밀번호"
              className="h-9 w-40 rounded-lg border border-gray-300 px-3 text-gray-700 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <button className="h-9 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700 active:scale-95">
              로그인
            </button>
          </div>
        </div>
      </header>
      <main
        className={`w-full max-w-6xl h-full flex flex-col px-10 mx-auto mt-10`}
      >
        <Link href={`/signup`} className={`border rounded p-3 mx-auto`}>
          회원가입
        </Link>
        <h1 className={`text-3xl font-bold ml-10 my-8`}>돈치킨 메뉴</h1>
        <section className={`flex flex-col gap-y-5`}>
          {menus.data
            .sort((a: TUser, b: TUser) => (a.id < b.id ? 1 : -1))
            .map((menu: TUser) => {
              return (
                <div key={menu.id} className={`flex flex-col gap-y-2`}>
                  <div>{menu.date.slice(0, 10)}</div>
                  <div>{menu.menu}</div>
                </div>
              );
            })}
        </section>
      </main>
    </>
  );
};

export default Home;
