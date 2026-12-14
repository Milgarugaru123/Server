type TAddBoard = {
  func: Function;
};

const AddBoard = ({ func }: TAddBoard) => {
  return (
    <>
      <div className={`w-full h-15 flex justify-between items-start`}>
        <div className={`flex-2 text-xl font-bold self-end`}>제목</div>
        <div className={`flex-1 text-xl font-bold flex gap-x-5 items-center`}>
          <div className={`flex-1  text-nowrap`}>작성자</div>
          <input
            type="text"
            className={`font-normal flex-10 border rounded-xl px-3 py-1`}
            onChange={(e) => {
              func(0, e.target.value);
            }}
          />
        </div>
      </div>
      <input
        type="text"
        className={`text-lg border rounded-xl px-5 py-2`}
        onChange={(e) => {
          func(1, e.target.value);
        }}
      />
      <div className={`text-xl font-bold mt-8`}>내용</div>
      <textarea
        className={`h-50 text-lg border rounded-xl px-3 py-2`}
        onChange={(e) => {
          func(2, e.target.value);
        }}
      />
    </>
  );
};

export default AddBoard;
