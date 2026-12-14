type TBoard = {
  title: string;
  plot: string;
  name: string;
  time: string;
};

const Board = ({ title, plot, name, time }: TBoard) => {
  return (
    <article className={`border-2 rounded-lg flex flex-col p-5 gap-y-3`}>
      <div className={`text-2xl font-bold flex gap-x-10 items-end ml-3`}>
        {title}
        <span className={`text-base`}>( {name} )</span>
      </div>
      <div className={`text-lg`}>{plot}</div>
      <div className={`text-sm flex gap-x-3 mt-5 mr-5 self-end`}>
        <span>{`<`} 작성 시간 :</span>
        {time
          .slice(0, 10)
          .split(`-`)
          .map((times, i) => {
            switch (i) {
              case 0:
                return times + `년 `;

              case 1:
                return times + `월 `;

              case 2:
                return times + `일 >`;
            }
          })}
      </div>
    </article>
  );
};

export default Board;
