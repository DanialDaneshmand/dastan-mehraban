import { MdKeyboardArrowLeft } from "react-icons/md";

type BreadCrumbsProps={
    title:string;
    dashboardTitle:string
}

export default function BreadCrumbs({title,dashboardTitle}:BreadCrumbsProps) {
  return (
    <div className=" flex   text-xs py-2 items-center">
      <p className="text-[#939FAD]">{dashboardTitle}</p>
      <div className=" flex items-end">
        <MdKeyboardArrowLeft />
      </div>
      <p className="text-[#2C3339]">{title}</p>
    </div>
  );
}
