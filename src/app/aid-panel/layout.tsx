import HeaderPanel from "@/ui/HeaderPanel";
import SidebarPanel from "@/ui/SideBarPanel";
import { BsCardChecklist, BsPlayCircle } from "react-icons/bs";
import { FaRegBell } from "react-icons/fa6";
import { FiSettings } from "react-icons/fi";
import { TbArrowBackUp } from "react-icons/tb";

type LayoutProps = {
  children: React.ReactNode;
};

const sidebarPanelOptions = [
  {
    id: 1,
    label: "میز کار",
    icon: <FaRegBell />,
    href: "/aid-panel/work-desk",
    isActive:true
  },
  {
    id: 2,
    label: "وظایف",
    icon: <BsCardChecklist />,
    href: "/aid-panel/functions",
  },
  {
    id: 3,
    label: "اعلانات",
    icon: <FaRegBell />,
    href: "/aid-panel/notifications",
  },
  {
    id: 4,
    label: "ویدیو های اموزشی",
    icon: <BsPlayCircle />,
    href: "/aid-panel/videos",
  },
  {
    id: 5,
    label: "بازخورد ها",
    icon: <TbArrowBackUp />,
    href: "/aid-panel/feedbacks",
  },
  {
    id: 6,
    label: "تنظیمات",
    icon: <FiSettings />,
    href: "/aid-panel/settings",
  },
];

export default function layout({ children }: LayoutProps) {
  return (
    <div className="grid grid-cols-12 ">
      <div className=" hidden lg:block col-span-3 bg-[#F0F2F5]">
        
          <SidebarPanel items={sidebarPanelOptions}/>
      </div>
      <div className=" col-span-12 lg:col-span-9 bg-[#F0F2F5] h-full">
        <HeaderPanel />
        {children}
      </div>
    </div>
  );
}
