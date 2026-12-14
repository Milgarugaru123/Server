import Board from "@/src/Board";

type TBoardDatas = {
  id: number;
  title: string;
  plot: string;
  writer: string;
  written_date: string;
};

const Boards = async () => {
  // "use cache";

  try {
    const boardData: TBoardDatas[] = await fetch(`http://localhost:3001`, {
      cache: "no-cache",
    })
      .then((res) => res.json())
      .catch((err) => {
        throw err;
      });

    return (
      <>
        {boardData.length ? (
          boardData.map((board, i) => {
            return (
              <Board
                key={i}
                title={board.title}
                plot={board.plot}
                name={board.writer}
                time={board.written_date}
              />
            );
          })
        ) : (
          <div className={`text-3xl self-center`}>작성된 글이 없습니다.</div>
        )}
      </>
    );
  } catch (err) {
    console.error(`${err}`);

    return (
      <>
        <div className={`text-3xl self-center`}>
          방명록 DB에 연결할 수 없습니다.
        </div>
        <div className={`text-3xl self-center`}>
          只今掲示板DBに連結ができないです。
        </div>
      </>
    );
  }
};

export default Boards;
