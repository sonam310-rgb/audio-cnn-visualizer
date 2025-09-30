const ColorScale = ({
  // width = 200,
  // height = 16,
  min = -1,
  max = 1,
}: {
  // width?: number;
  // height?: number;
  min?: number;
  max?: number;
}) => {
  return (
    <div className="flex w-full items-center justify-center gap-2">
      <span className="text-[10px] text-stone-500 sm:text-xs">{min}</span>
      <div
        className="h-3 w-full max-w-md rounded border border-stone-500 sm:h-4"
        style={{
          background:
            "linear-gradient(to right, rgb(255,128,51), rgb(255,255,255), rgb(51,128,255))",
        }}
      />
      <span className="text-[10px] text-stone-500 sm:text-xs">{max}</span>
    </div>
  );


};

export default ColorScale;
