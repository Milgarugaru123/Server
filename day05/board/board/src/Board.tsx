type TBoard = {
  title: string;
  plot: string;
  name: string;
  time: string;
};

const Board = ({ title, plot, name, time }: TBoard) => {
  return (
    <article>
      <div>{title}</div>
      <div>{plot}</div>
      <div>{name}</div>
      <div>{time}</div>
    </article>
  );
};

export default Board;
