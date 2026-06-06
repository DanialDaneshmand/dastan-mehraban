import AddNewBtn from "./AddNewBtn";
import BreadCrumbs from "./BreadCrumbs";
import PersianDate from "./PersianDateTime";

interface PageHeaderProps {
  title: string;
  breadCrumbsTitle: string;
  dashboardTitle: string;
  addNewBtnTitle: string;
  href?: string;
  onClick?:()=>void 
}

export default function PageHeader({
  title,
  breadCrumbsTitle,
  dashboardTitle,
  addNewBtnTitle,
  href,
  onClick
}: PageHeaderProps) {
  return (
    <div className="w-full sm:flex sm:flex-row sm:justify-between sm:items-center">
      <div>
        <p className="font-bold text-[#414A53]">{title}</p>
        <div className="block sm:hidden">
          <PersianDate />
        </div>
        <div className="hidden sm:block">
          <BreadCrumbs
            title={breadCrumbsTitle}
            dashboardTitle={dashboardTitle}
          />
        </div>
      </div>
      <div className="mt-4 sm:mt-0">
        <AddNewBtn title={addNewBtnTitle} href={href} onClick={onClick}/>
      </div>
    </div>
  );
}
