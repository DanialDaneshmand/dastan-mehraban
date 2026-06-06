type CloseBtnProps = {
  icon?: React.ReactNode;
  title: string;
  onClose:()=>void
};

export default function CloseBtn({ icon, title ,onClose}: CloseBtnProps) {
  return (
    <button onClick={onClose} className="flex w-full justify-center items-center gap-x-1 bg-gray-200 px-5 cursor-pointer py-2 rounded-lg font-medium">
      <span>{title}</span>
      {icon && <span>{icon}</span>}
    </button>
  );
}
