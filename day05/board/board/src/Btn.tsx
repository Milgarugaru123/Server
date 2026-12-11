type TBtn = {
  desc: string;
  func: Function;
};

const Btn = ({ desc, func }: TBtn) => {
  return (
    <>
      <button
        className={`text-fuchsia-50 text-lg border border-fuchsia-200 rounded-lg bg-purple-950 px-4 py-1.5 text-nowrap`}
        onClick={() => {
          func();
        }}
      >
        {desc}
      </button>
    </>
  );
};

export default Btn;
