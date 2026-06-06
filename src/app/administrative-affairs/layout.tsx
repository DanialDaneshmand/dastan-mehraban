import HeaderPanel from "@/ui/HeaderPanel";
import SidebarPanel from "@/ui/SideBarPanel";
import { FaRegBell } from "react-icons/fa6";

type LayoutProps = {
  children: React.ReactNode;
};

const sidebarOptions = [
  {
    id: 1,
    label: "میز کار",
    icon: <FaRegBell />,
    href: "/administrative-affairs/work-desk",
    isActive: true,
  },
  {
    id: 2,
    label: "لیست درخواست ها",
    icon: <FaRegBell />,
    href: "/administrative-affairs/request-list",
  },
  {
    id: 3,
    label: "وظایف",
    icon: <FaRegBell />,
    href: "/administrative-affairs/functions",
  },
  {
    id: 4,
    label: "اعلانات",
    icon: <FaRegBell />,
    href: "/administrative-affairs/notifications",
  },
  {
    id: 5,
    label: "ویدیو های اموزشی",
    icon: <FaRegBell />,
    href: "/administrative-affairs/videos",
  },
  {
    id: 6,
    label: "بازخوردها",
    icon: <FaRegBell />,
    href: "/administrative-affairs/feedbacks",
  },
  {
    id: 7,
    label: "تنظیمات",
    icon: <FaRegBell />,
    href: "/administrative-affairs/settings",
  },
];

export default function layout({ children }: LayoutProps) {
  return (
    <div className="grid grid-cols-12 ">
      <div className=" hidden lg:block col-span-3 bg-[#F0F2F5]">
        <SidebarPanel items={sidebarOptions} />
      </div>
      <div className=" col-span-12 lg:col-span-9 bg-[#F0F2F5] h-full">
        <HeaderPanel />
        {children}
      </div>
    </div>
  );
}
