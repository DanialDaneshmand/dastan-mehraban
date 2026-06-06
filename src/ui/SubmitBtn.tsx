

type SubmitBtnProps={
   icon: React.ReactNode,
    title:string
}

export default function SubmitBtn({icon,title}:SubmitBtnProps) {
  return (
    <button className="flex w-full justify-center items-center gap-x-1 bg-[#F8AC3F] px-5 cursor-pointer py-2 rounded-lg font-medium">
      <span>{title}</span>
      <span>
        {icon}
      </span>
    </button>
  );
}
