"use client";
import InformationCard from "@/ui/InformationCard";
import PageHeader from "@/ui/PageHeader";
import PrintBtn from "@/ui/PrintBtn";
import SearchInput from "@/ui/SearchInput";
import { toPersianNumbers } from "@/utils/toPersianNumber";
import Link from "next/link";
import { Dispatch, SetStateAction, useMemo, useRef, useState } from "react";
import FilterSelect from "@/ui/SelectInput";
import {
  FaArrowLeft,
  FaCircle,
  FaPencil,
  FaRegCircleCheck,
  FaUser,
} from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import { useReactToPrint, UseReactToPrintOptions } from "react-to-print";
import { ChangeHandlerEvent } from "@/types/common";
import { DataTable } from "@/ui/Table";
import { ClientDetailForm } from "@/types/aidPanelFormTypes";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Modal from "@/ui/Modal";
import CreateForm from "@/ui/CreateForm";
import RHFTextField from "@/ui/RHFTextFeild";
import SubmitBtn from "@/ui/SubmitBtn";
import CloseBtn from "@/ui/CloseBtn";
import * as yup from "yup";
import BranchChart from "@/ui/BranchChart";
import RoleDistributionChart from "@/ui/RoleDistributionChart";
import SignupChart from "@/ui/SignupCharts";
import { RecruitmentForm } from "@/types/administrativeAffairsFormTypes";
import Select from "@/ui/Select";
import JalaliDatePicker from "@/ui/JalaliDateInput";
import { LuCircleCheck, LuClock } from "react-icons/lu";

interface InformationCardProps {
  item: {
    id: number;
    color: string;
    bgColor: string;
    title: string;
    count: string;
  };
}

interface RecruitmentModalProps {
  recruitmentStep: number;
  setRecruitmentStep: React.Dispatch<React.SetStateAction<number>>;
}

interface ClientDetailModalProps {
  setModalName: Dispatch<SetStateAction<string | null>>;
  modalName: string | null;
}

const items = [
  {
    id: 1,
    color: "text-[#0F9C72]",
    bgColor: "bg-[#EEFFF4]",
    title: "کل مددجویان",
    count: `${toPersianNumbers(45)}/${toPersianNumbers(45)}`,
  },
  {
    id: 2,
    color: "text-[#FF8400]",
    bgColor: "bg-[#FFF3E5]",
    title: "مددجویان فعال",
    count: `${toPersianNumbers(45)}/${toPersianNumbers(45)}`,
  },
  {
    id: 3,
    color: "text-[#9810FA]",
    bgColor: "bg-[#FBF6FF]",
    title: "در انتظار بررسی",
    count: `${toPersianNumbers(45)}/${toPersianNumbers(45)}`,
  },
  {
    id: 4,
    color: "text-[#DC2626]",
    bgColor: "bg-[#FFEEEE]",
    title: "وظایف مددکار",
    count: `${toPersianNumbers(45)}/${toPersianNumbers(45)}`,
  },
];

const fastAccessItems = [
  { id: 1, label: "افزودن مددکار", icon: <FiUsers />, href: "/" },
  { id: 2, label: "افزودن شعبه", icon: <FiUsers />, href: "/" },
  { id: 3, label: "افزودن معاونت", icon: <FiUsers />, href: "/" },
];

const users = [
  {
    id: 1,
    name: "رضا فیروزی",
    phone: "۰۹۱۲۳۴۵۶۷۸۹",
    registerDate: "۱۳۹۷/۱۲/۲۷",
    registerDateEnd: "۱۳۹۸/۱۲/۲۷",
    familyCount: "۴ نفر",
    familyType: "خانواده",
    lastVisitStart: "۱۴۰۱/۱۲/۲۷",
    lastVisitEnd: "۱۴۰۲/۱۲/۲۷",
    amount: "۲۵۰,۰۰۰ تومان",
    status: "active",
    statusText: "فعال",
    melliCode: 2480370001,
  },
  {
    id: 2,
    name: "مریم سعادت",
    phone: "۰۹۱۸۷۶۵۴۳۲۱",
    registerDate: "۱۳۹۹/۰۵/۱۰",
    registerDateEnd: "۱۴۰۰/۰۵/۱۰",
    familyCount: "۲ نفر",
    familyType: "انفرادی",
    lastVisitStart: "۱۴۰۲/۰۱/۱۵",
    lastVisitEnd: "۱۴۰۳/۰۱/۱۵",
    amount: "۰ تومان",
    status: "pending",
    statusText: "در انتظار",
    melliCode: 1234567890,
  },
  {
    id: 3,
    name: "امیررضا علوی",
    phone: "۰۹۳۵۱۱۱۲۲۳۳",
    registerDate: "۱۴۰۰/۰۸/۱۲",
    registerDateEnd: "۱۴۰۱/۰۸/۱۲",
    familyCount: "۳ نفر",
    familyType: "خانواده",
    lastVisitStart: "۱۴۰۲/۱۰/۲۰",
    lastVisitEnd: "۱۴۰۳/۱۰/۲۰",
    amount: "۸۵,۰۰۰ تومان",
    status: "active",
    statusText: "فعال",
    melliCode: 4567891234,
  },
  {
    id: 4,
    name: "نیکو همتی",
    phone: "۰۹۱۲۹۹۹۸۸۷۷",
    registerDate: "۱۳۹۸/۰۳/۰۵",
    registerDateEnd: "۱۳۹۹/۰۳/۰۵",
    familyCount: "۵ نفر",
    familyType: "خانواده",
    lastVisitStart: "۱۴۰۱/۰۶/۱۲",
    lastVisitEnd: "۱۴۰۲/۰۶/۱۲",
    amount: "۱۲,۰۰۰ تومان",
    status: "inactive",
    statusText: "غیرفعال",
    melliCode: 2412345678,
  },
  {
    id: 5,
    name: "حسین منتظری",
    phone: "۰۹۱۹۵۵۵۴۴۳۳",
    registerDate: "۱۴۰۱/۰۱/۲۰",
    registerDateEnd: "۱۴۰۲/۰۱/۲۰",
    familyCount: "۱ نفر",
    familyType: "انفرادی",
    lastVisitStart: "۱۴۰۳/۰۲/۰۱",
    lastVisitEnd: "۱۴۰۴/۰۲/۰۱",
    amount: "۱۵۰,۰۰۰ تومان",
    status: "active",
    statusText: "فعال",
    melliCode: 2289988776,
  },
  {
    id: 6,
    name: "سارا کریمی",
    phone: "۰۹۳۰۴۴۴۳۳۲۲",
    registerDate: "۱۳۹۷/۰۹/۱۵",
    registerDateEnd: "۱۳۹۸/۰۹/۱۵",
    familyCount: "۴ نفر",
    familyType: "خانواده",
    lastVisitStart: "۱۴۰۲/۰۷/۳۰",
    lastVisitEnd: "۱۴۰۳/۰۷/۳۰",
    amount: "۰ تومان",
    status: "pending",
    statusText: "در انتظار",
    melliCode: 5566778899,
  },
  {
    id: 7,
    name: "علی اصغری",
    phone: "۰۹۱۲۲۲۲۱۱۰۰",
    registerDate: "۱۴۰۲/۱۰/۰۱",
    registerDateEnd: "۱۴۰۳/۱۰/۰۱",
    familyCount: "۳ نفر",
    familyType: "خانواده",
    lastVisitStart: "۱۴۰۳/۰۱/۰۱",
    lastVisitEnd: "۱۴۰۴/۰۱/۰۱",
    amount: "۴۲۰,۰۰۰ تومان",
    status: "active",
    statusText: "فعال",
    melliCode: 2480379999,
  },
  {
    id: 8,
    name: "فاطمه حسینی",
    phone: "۰۹۱۵۳۳۳۴۴۵۵",
    registerDate: "۱۳۹۶/۱۱/۱۱",
    registerDateEnd: "۱۳۹۷/۱۱/۱۱",
    familyCount: "۲ نفر",
    familyType: "خانواده",
    lastVisitStart: "۱۴۰۱/۱۲/۰۱",
    lastVisitEnd: "۱۴۰۲/۱۲/۰۱",
    amount: "۰ تومان",
    status: "inactive",
    statusText: "غیرفعال",
    melliCode: 6655443322,
  },
];
const tableHeaderItems = [
  { id: 0, title: "#" },
  { id: 1, title: "نام و نام خانوادگی" },
  { id: 2, title: "تاریخ ثبت " },
  { id: 3, title: "کد ملی" },
  { id: 4, title: "تعداد خانوار" },
  { id: 5, title: "تلفن" },
  { id: 6, title: "اخرین بازدید" },
  { id: 7, title: "وضعیت" },
  { id: 8, title: "عملیات" },
];

const clientDetailSchema = yup
  .object({
    name: yup.string().required("  نام و نام خانوادگی الزامی است"),
    melliCode: yup.string().required("     کد ملی الزامی است"),
    phoneNumber: yup.string().required("شماره تماس الزامی است"),
    branch: yup.string().required("نام شعبه الزامی است"),
  })
  .required();

const recruitmentSchema = yup
  .object({
    unit: yup.string().required(" نام شعبه الزامی است"),
    membershipDate: yup.string().required("تاریخ عضویت الزامی است"),
  })
  .required();

const options = ["همه وضعیت ها", "فعال", "غیرفعال", "در انتظار"];

const selectOptions = [
  { id: 1, title: "داخلی", value: "inside" },
  { id: 2, title: "خارجی", value: "outside" },
];

const recentActivities = [
  { id: 1, title: "ایجاد مددکار جدید" },
  { id: 2, title: "ایجاد مددکار جدید" },
  { id: 3, title: "ایجاد مددکار جدید" },
  { id: 4, title: "ایجاد مددکار جدید" },
];

const managerItems = [
  {
    id: 1,
    title: "مدیریت شعب",
    desc: "مشاهده و ویرایش",
    icon: <FaUser />,
    color: "text-[#00A63E]",
    bgColor: "bg-[#F0FDF4]",
    href: "/",
    linkTitle: "مشاهده لیست",
  },
  {
    id: 2,
    title: "مدیریت معاونت ها",
    desc: "مشاهده و ویرایش",
    icon: <FaUser />,
    color: "text-[#9810FA]",
    bgColor: "bg-[#FAF5FF]",
    href: "/",
    linkTitle: "مشاهده لیست",
  },
  {
    id: 3,
    title: "اطلاعات من ",
    desc: "مشاهده پروفایل",
    icon: <FaUser />,
    color: "text-[#E60076]",
    bgColor: "bg-[#FDF2F8]",
    href: "/",
    linkTitle: "مشاهده پروفایل",
  },
  {
    id: 4,
    title: "مدیریت مددکاران",
    desc: "مشاهده و ویرایش",
    icon: <FaUser />,
    color: "text-[#155DFC]",
    bgColor: "bg-[#EFF6FF]",
    href: "/",
    linkTitle: "مشاهده لیست",
  },
  {
    id: 5,
    title: "مدیریت انبار ها ",
    desc: "مشاهده و ویرایش",
    icon: <FaUser />,
    color: "text-[#0092B8]",
    bgColor: "bg-[#ECFEFF]",
    href: "/",
    linkTitle: "مشاهده لیست",
  },
  {
    id: 6,
    title: "مدیریت کاربران",
    desc: "مشاهده و ویرایش",
    icon: <FaUser />,
    color: "text-[#F54900]",
    bgColor: "bg-[#FFF7ED]",
    href: "/",
    linkTitle: "مشاهده لیست",
  },
];

export default function page() {
  const [modalName, setModalName] = useState<null | string>(null);
  const [recruitmentStep, setRecruitmentStep] = useState(2);
  const [filterAndSearchValues, setFilterAndSearchValues] = useState({
    search: "",
    status: options[0],
  });

  const tableRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: tableRef,
    documentTitle: "My Table",
  } as UseReactToPrintOptions);

  const handleInputChange = (e: ChangeHandlerEvent) => {
    setFilterAndSearchValues({
      ...filterAndSearchValues,
      [e.target.name]: e.target.value,
    });
  };

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      // search based on name and melli code
      const matchesSearch =
        user.name.includes(filterAndSearchValues.search) ||
        user.melliCode
          .toString()
          .toLocaleLowerCase()
          .includes(filterAndSearchValues.search.toLocaleLowerCase());

      // filter based on status
      const matchesStatus =
        filterAndSearchValues.status === "همه وضعیت ها" ||
        user.statusText === filterAndSearchValues.status;

      return matchesSearch && matchesStatus;
    });
  }, [filterAndSearchValues]);

  const renderModal = () => {
    switch (modalName) {
      case "client-detail":
        return (
          <ClientDetailModal
            modalName={modalName}
            setModalName={setModalName}
          />
        );
      case "show-folder":
        return (
          <ClientDetailModal
            modalName={modalName}
            setModalName={setModalName}
          />
        );
      case "edit-info":
        return (
          <ClientDetailModal
            modalName={modalName}
            setModalName={setModalName}
          />
        );

      default:
        return null;
    }
  };
  return (
    <div className="px-4 sm:px-8 py-6">
      {/* header */}
      <PageHeader
        title="مدیریت اداری"
        breadCrumbsTitle="میز کار"
        dashboardTitle="اداری"
        addNewBtnTitle="درخواست جذب نیرو"
        // href="/administrative-affairs/recruitment"
        onClick={() => setRecruitmentStep(1)}
      />
      {/* Recruitment Modal */}
      <RecruitmentModal
        recruitmentStep={recruitmentStep}
        setRecruitmentStep={setRecruitmentStep}
      />
      {/* cards information */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 md:gap-y-0 gap-x-4 py-4">
        {items.map((item) => (
          <InformationCard key={item.id} item={item} />
        ))}
      </div>
      {/* Fast Access */}
      <FastAccess />
      {/* client list */}
      <div className="w-full">
        <p className="my-4 font-bold text-[#414A53]">لیست مددجویان</p>
        {/* search container */}
        <div className="grid grid-cols-12 gap-y-4 md:gap-y-0 gap-x-4 w-full">
          <div className="col-span-12 md:col-span-7 pl-0 ">
            <SearchInput
              handleChange={handleInputChange}
              placeholder="جستجو بر اساس  نام و نام خانوادگی ..."
            />
          </div>
          <div className="col-span-6 md:col-span-3 ">
            <FilterSelect
              options={options}
              filterAndSearchValues={filterAndSearchValues}
              handleChange={handleInputChange}
            />
          </div>
          <div className="col-span-6  md:col-span-2">
            <PrintBtn handlePrint={handlePrint} />
          </div>
        </div>
        {/* table container */}
        <div className="mt-4">
          <div className="max-w-7xl mx-auto">
            <DataTable
              ref={tableRef}
              setModalName={setModalName}
              key={JSON.stringify(filterAndSearchValues)}
              tableHeaderItems={tableHeaderItems}
              data={filteredUsers.map((item) => {
                return {
                  id: item.id,
                  name: item.name,
                  registerDate: item.registerDate,
                  melliCode: item.melliCode,
                  familyCount: item.familyCount,
                  phone: item.phone,
                  lastVisitEnd: item.lastVisitEnd,
                };
              })}
              columns={[]}
            />
            {renderModal()}
          </div>
        </div>
        {/* charts container */}
        <div className="grid grid-cols-2 mt-4 gap-4">
          <div className="max-h-md">
            <BranchChart />
          </div>
          <div>
            <RoleDistributionChart />
          </div>
          <div>
            <SignupChart />
          </div>
          <div>
            <RecentActivity />
          </div>
        </div>
        {/* manager list */}
        <div className="grid grid-cols-2 mt-6 gap-4">
          {managerItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-5"
            >
              <div className="flex items-center gap-x-2">
                <div
                  className={` rounded-2xl p-4 ${item.bgColor} ${item.color}`}
                >
                  <span>{item.icon}</span>
                </div>
                <div>
                  <p className="text-[#0A0A0A] font-medium">{item.title}</p>
                  <p className=" text-[#828282] text-xs mt-1">{item.desc}</p>
                </div>
              </div>
              <div>
                <Link
                  href={item.href}
                  className="text-[#0A0A0A] text-xs border border-gray-200 rounded-full flex justify-center items-center py-2 hover:bg-gray-200 mt-4 font-medium w-full"
                >
                  <span>{item.linkTitle}</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecruitmentModal({
  recruitmentStep,
  setRecruitmentStep,
}: RecruitmentModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
    control,
  } = useForm<RecruitmentForm>({
    resolver: yupResolver(recruitmentSchema),
    mode: "onBlur",
  });
  const onSubmit: SubmitHandler<RecruitmentForm> = async (data) => {
    console.log(data);
    setRecruitmentStep(2);
  };
  return recruitmentStep === 1 ? (
    <Modal
      onClose={() => setRecruitmentStep(0)}
      open={recruitmentStep === 1}
      title="درخواست جذب نیرو"
      description="کد درخواست : REQ-003"
    >
      <CreateForm onSubmit={handleSubmit(onSubmit)}>
        <div className="h-full flex items-start">
          <RHFTextField
            errors={errors}
            isRequire
            label="واحد"
            name="unit"
            placeholder="نام واحد"
            register={register}
          />
        </div>
        {/* <div>
          <Select
            control={control}
            label="نوع شغل "
            name="jobType"
            options={selectOptions}
          />
        </div> */}
        {/* <div className="h-full flex items-start">
          <RHFTextField
            errors={errors}
            isRequire
            label="شغل درخواستی"
            name="unit"
            placeholder="شغل درخواستی"
            register={register}
          />
        </div>
        <div className="h-full flex items-start">
          <RHFTextField
            errors={errors}
            isRequire
            label="نام درخواست کننده "
            name="unit"
            placeholder="نام درخواست کننده"
            register={register}
          />
        </div> */}
        <div className=" w-full h-full flex items-start">
          <Controller
            name="membershipDate"
            control={control}
            render={({ field }) => (
              <JalaliDatePicker
                label="تاریخ"
                required
                value={field.value}
                onChange={field.onChange}
                error={errors.membershipDate?.message}
              />
            )}
          />
        </div>
        {/* <div className="h-full flex items-start">
          <RHFTextField
            errors={errors}
            isRequire
            label="تعداد نیرو "
            name="unit"
            placeholder="تعداد نیرو"
            register={register}
          />
        </div>
        <div className="h-full flex items-start">
          <RHFTextField
            errors={errors}
            isRequire
            label="اولویت"
            name="unit"
            placeholder="اولویت"
            register={register}
          />
        </div>
        <div className="h-full flex items-start">
          <RHFTextField
            errors={errors}
            isRequire
            label="توضیحات درخواست"
            name="unit"
            placeholder="توضیحات درخواست"
            register={register}
          />
        </div> */}
        {/* Btns container */}

        <div className="flex gap-x-6 w-full justify-between py-4">
          <button className="py-2 w-40 rounded-lg bg-[#F8AC3F] font-medium">
            ثبت درخواست
          </button>
          <button className="py-2 w-40 rounded-lg bg-white font-medium">
            انصراف
          </button>
        </div>
      </CreateForm>
    </Modal>
  ) : (
    <Modal onClose={() => setRecruitmentStep(0)} open={recruitmentStep === 2}>
      <div className=" flex flex-col items-center space-y-4" >
        <div className="w-full flex justify-center ">
          <div className="bg-[#DCFCE7] rounded-full ">
            <LuCircleCheck className="text-[#00A53E] text-5xl" />
          </div>
        </div>
        <p className="text-2xl py-4 font-bold">درخواست شما با موفقیت ثبت شد !</p>
        <p className="text-[#737373]">
          فرم درخواست استخدام شما با موفقیت در سیستم ثبت گردید .
        </p>
        <div className="bg-[#FFF7ED] border border-[#FFD6A7] flex items-center gap-x-2 p-3 rounded-2xl">
          <span>
            <LuClock className="text-[#F8AC3F] text-3xl" />
          </span>
          <span>
            درخواست شما در حال بررسی توسط معاونت بخش مربوطه سازمان خیریه دستان
            مهربان است .
          </span>
        </div>
        {/* btns container */}
        <div className="flex gap-x-6 w-full justify-between py-4">
          <button className="py-2 w-40 rounded-lg bg-[#F8AC3F] font-medium">
            ثبت درخواست
          </button>
          <button className="py-2 w-40 rounded-lg bg-white font-medium">
            انصراف
          </button>
        </div>
      </div>
    </Modal>
  );
}

function ClientDetailModal({
  setModalName,
  modalName,
}: ClientDetailModalProps) {
  const editValues = {
    name: "مریم احمدی",
    melliCode: "248000000",
    phoneNumber: "09171111111",
    branch: "تهران",
  };
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<ClientDetailForm>({
    resolver: yupResolver(clientDetailSchema),
    mode: "onBlur",
    defaultValues: editValues,
  });
  const onSubmit: SubmitHandler<ClientDetailForm> = async (data) => {
    console.log(data);
  };
  return (
    <Modal
      onClose={() => setModalName(null)}
      open={Boolean(modalName)}
      title="جزییات مددجو"
      description="اطلاعات کامل و دسترسی های مددجو"
    >
      {/* image a status container */}
      <div className="bg-gray-200 flex p-5 gap-x-5 rounded-xl border border-gray-300 shadow-sm">
        <div>
          <div className="p-1 rounded-full border bg-white border-gray-100 shadow-sm">
            <div className="rounded-full  overflow-hidden">
              <img
                src="/profile/prof.webp"
                alt=""
                className="h-16 w-16 rounded-full object-cover object-center"
              />
            </div>
          </div>
        </div>
        <div className="space-y-1">
          <p className=" font-bold text-lg">مریم احمدی</p>
          <p className=" text-gray-500">@m-ahmadi</p>
          <div className=" flex items-center gap-x-3">
            <div className=" flex items-center gap-x-1 bg-green-200 text-green-700 font-medium text-sm py-1 px-2 rounded-md">
              <span>
                <FaRegCircleCheck />
              </span>
              <span>فعال</span>
            </div>
            <div className=" flex items-center gap-x-1 bg-amber-200 text-amber-700 font-medium text-sm py-1 px-2 rounded-md">
              مددجو
            </div>
          </div>
        </div>
      </div>
      {/* form container */}
      <CreateForm onSubmit={handleSubmit(onSubmit)}>
        <RHFTextField
          errors={errors}
          label="نام و نام خانوادگی"
          name="name"
          register={register}
          isRequire
        />
        <RHFTextField
          errors={errors}
          label="کد ملی"
          name="melliCode"
          register={register}
          Icon={<FaPencil />}
          isRequire
        />
        <RHFTextField
          errors={errors}
          label="شماره تماس"
          name="phoneNumber"
          register={register}
          Icon={<FaPencil />}
          isRequire
        />
        <RHFTextField
          errors={errors}
          label="شعبه"
          name="branch"
          register={register}
          Icon={<FaPencil />}
          isRequire
        />
        <RHFTextField
          errors={errors}
          label="شعبه"
          name="branch"
          register={register}
          Icon={<FaPencil />}
          isRequire
        />
        {/* client information */}
        <div className="  p-5 bg-blue-200 font-medium text-sm my-8 text-blue-600 gap-x-5 rounded-xl border border-blue-300 shadow-sm">
          <div className="flex items-center justify-between">
            <p>خدمات ارایه شده به مددجو </p>
            <p>{toPersianNumbers(145)}</p>
          </div>
          <div className="flex items-center justify-between mt-3">
            <p>براورد قیمت ارایه شده</p>
            <p>{toPersianNumbers(5_000_000)} تومان</p>
          </div>
        </div>
        {/* end of client information */}
        <div className="flex items-center justify-between gap-x-6">
          <SubmitBtn title="ویرایش" icon={<FaPencil />} />
          <CloseBtn title="بستن" onClose={() => setModalName(null)} />
        </div>
      </CreateForm>
    </Modal>
  );
}

function FastAccess() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4">
      <div className="flex items-center gap-x-1 text-[#3E4750] mb-5 font-bold">
        <span>
          <FaUser />
        </span>
        <span>دسترسی سریع</span>
      </div>
      <div className=" grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-4 sm:gap-y-0">
        {fastAccessItems.map((item) => (
          <Link href={item.href} key={item.id}>
            <div className="flex flex-col items-center bg-[#4A4A4A] text-white rounded-lg p-4 text-sm cursor-pointer">
              <div>{item.icon}</div>
              <span>{item.label}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function RecentActivity() {
  return (
    <div className="w-full h-full bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className=" flex items-center justify-between ">
        <p className="text-[#414A53] font-medium text-lg">فعالیت های اخیر </p>
        <button className="flex items-center gap-x-1 text-sm">
          <span>بیشتر</span>
          <span>
            <FaArrowLeft />
          </span>
        </button>
      </div>
      <div className=" ">
        <div className="space-y-2 mt-8 overflow-y-auto h-[215]">
          {recentActivities.map((item) => (
            <div key={item.id} className="bg-[#F0F2F5] rounded-xl w-full p-3">
              <div className="flex items-center gap-x-2">
                <span>
                  <FaCircle fontSize={12} className="text-green-500" />
                </span>
                <span>{item.title}</span>
              </div>
              <div className="flex gap-x-2 items-center mt-2 text-sm text-[#737373]">
                <span>علی محمدی</span>
                <span>
                  <FaCircle fontSize={6} />
                </span>
                <span>5 دقیقه پیش</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
