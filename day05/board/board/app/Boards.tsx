// "use cache";

import Board from "@/src/Board";

const boardData = [
  { title: `title`, plot: `test`, name: `홍길동`, time: `2026-11-11` },
  { title: `title2`, plot: `test2`, name: `임꺽정`, time: `2026-12-1` },
  { title: `title123`, plot: `test123`, name: `전우치`, time: `2026-12-25` },
];

const Boards = async () => {
  const boardData = await fetch(`http://localhost:3001`, {
    cache: `force-cache`,
  }).then((res) => res.json());
  console.log(boardData);

  return (
    <>
      {boardData.length ? (
        boardData.map((board, i) => {
          return (
            <Board
              key={i}
              title={board.title}
              plot={board.plot}
              name={board.name}
              time={board.time}
            />
          );
        })
      ) : (
        <div className={`text-3xl self-center`}>작성된 글이 없습니다.</div>
      )}
    </>
  );
};

export default Boards;
