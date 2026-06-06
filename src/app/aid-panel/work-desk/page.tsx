"use client";
import FilterSelect from "@/ui/SelectInput";
import { toPersianNumbers } from "@/utils/toPersianNumber";
import { useReactToPrint, UseReactToPrintOptions } from "react-to-print";
import { FiUser } from "react-icons/fi";
import { IoIosArrowBack } from "react-icons/io";
import { Dispatch, SetStateAction, useMemo, useRef, useState } from "react";
import { PiBuildingApartment } from "react-icons/pi";
import { LuPhone } from "react-icons/lu";
import { SlLocationPin } from "react-icons/sl";
import { IoCalendarClearOutline } from "react-icons/io5";
import VisitsChart from "@/ui/VisitCharts";
import SignupChart from "@/ui/SignupCharts";
import PrintBtn from "@/ui/PrintBtn";
import SearchInput from "@/ui/SearchInput";
import Modal from "@/ui/Modal";
import { FaPencil, FaRegCircleCheck } from "react-icons/fa6";
import RHFTextField from "@/ui/RHFTextFeild";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import { ClientDetailForm, ShowFolderForm } from "@/types/aidPanelFormTypes";
import CreateForm from "@/ui/CreateForm";
import SubmitBtn from "@/ui/SubmitBtn";
import CloseBtn from "@/ui/CloseBtn";
import Select from "@/ui/Select";
import PageHeader from "@/ui/PageHeader";
import InformationCard from "@/ui/InformationCard";
import { DataTable } from "@/ui/Table";
import { ChangeHandlerEvent } from "@/types/common";

type ClientDetailModalProps = {
  setModalName: Dispatch<SetStateAction<string | null>>;
  modalName: string | null;
};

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

const statusOptions = [
  { id: 1, title: "انتخاب کنید ...", value: "" },
  { id: 2, title: "فعال", value: "active" },
  { id: 3, title: "غیر فعال", value: "inactive" },
];

const options = ["همه وضعیت ها", "فعال", "غیرفعال", "در انتظار"];

const clientDetailSchema = yup
  .object({
    name: yup.string().required("  نام و نام خانوادگی الزامی است"),
    melliCode: yup.string().required("     کد ملی الزامی است"),
    phoneNumber: yup.string().required("شماره تماس الزامی است"),
    branch: yup.string().required("نام شعبه الزامی است"),
  })
  .required();

const showFolderSchena = yup
  .object({
    name: yup.string().required("  نام و نام خانوادگی الزامی است"),
    melliCode: yup.string().required("     کد ملی الزامی است"),
    phoneNumber: yup.string().required("شماره تماس الزامی است"),
    status: yup.string().required("شماره تماس الزامی است"),
    address: yup.string().required("شماره تماس الزامی است"),
    numOfFamily: yup.string().required("ورود تعداد اعضای خانواده الزامی است"),
    doneFunctions: yup.string().required("ورود وظایف انجام شده الزامی است"),
  })
  .required();

export default function page() {
  const [modalName, setModalName] = useState<null | string>(null);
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
          <ShowFolderModal modalName={modalName} setModalName={setModalName} />
        );
      case "edit-info":
        return (
          <EditInformationModal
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
        title="داشبورد"
        breadCrumbsTitle="میز کار"
        dashboardTitle="مددکاری"
        addNewBtnTitle="مددجو جدید"
        href="/aid-panel/attract-client"
      />

      {/* cards information */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 md:gap-y-0 gap-x-4 py-6">
        {items.map((item) => (
          <InformationCard key={item.id} item={item} />
        ))}
      </div>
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
        <div className="mt-5">
          <div className="max-w-7xl mx-auto">
            <DataTable
              ref={tableRef}
              setModalName={setModalName}
              key={JSON.stringify(filterAndSearchValues)}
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
              tableHeaderItems={tableHeaderItems}
            />
            {renderModal()}
          </div>
        </div>
      </div>
      {/* branch informayion */}
      <div className="grid grid-cols-12 my-8 gap-x-4 gap-y-4 md:gap-y-4">
        {/* right section */}
        <BranchInformation />
        {/* left section */}
        <DutyContainer />
      </div>
      {/* charts container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SignupChart />
        <VisitsChart />
      </div>
    </div>
  );
}

function BranchInformation() {
  return (
    <div className="col-span-12 md:col-span-5 bg-white p-5 rounded-xl shadow-sm">
      <div className="flex items-center gap-x-1">
        <span>
          <PiBuildingApartment className=" text-2xl text-[#F8AC3F]" />
        </span>
        <span className="text-[#414A53] text-lg font-bold">اطلاعات شعبه</span>
      </div>
      <div className=" mt-6">
        <div className="grid grid-cols-2 ">
          <div>
            <p className="text-[#737373] text-sm">نام شعبه</p>
            <p className="text-[#0A0A0A] font-medium mt-1">شعبه مرکزی تهران</p>
          </div>
          <div>
            <p className="text-[#737373] text-sm">کد شعبه</p>
            <p className="text-[#0A0A0A] font-medium mt-1">
              {" "}
              {toPersianNumbers(101)}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 mt-5">
          <div>
            <p className="text-[#737373] text-sm"> مدیریت</p>
            <p className="text-[#0A0A0A] font-medium flex items-center gap-x-1 mt-1">
              <span>
                <FiUser className="  text-[#F8AC3F]" />
              </span>
              <span>دکتر محمدی</span>
            </p>
          </div>
          <div>
            <p className="text-[#737373] text-sm"> مدیریت</p>
            <p className="text-[#0A0A0A] font-medium flex items-center gap-x-1 mt-1">
              <span>
                <LuPhone className="  text-[#F8AC3F]" />
              </span>
              <span>{`${toPersianNumbers(0)}${toPersianNumbers(21)}-${toPersianNumbers(88888888)}`}</span>
            </p>
          </div>
        </div>
        <hr className="my-3 text-gray-200" />
        <div>
          <p className="text-[#737373] text-sm"> ادرس</p>
          <p className="text-[#0A0A0A] font-medium flex items-center gap-x-1 mt-1">
            <span>
              <SlLocationPin className="  text-[#F8AC3F]" />
            </span>
            <span>
              تهران , میدان ولیعصر , خیابان کریم خان , پلاک{" "}
              {toPersianNumbers(12)}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function DutyContainer() {
  return (
    <div className="col-span-12 md:col-span-7 bg-white rounded-xl p-5 shadow-sm">
      <div className="flex justify-between items-center">
        <div className="flex gap-x-1 items-center">
          <span>
            <IoCalendarClearOutline className="text-2xl text-[#F8AC3F]" />
          </span>
          <span className="text-[#414A53] text-lg font-bold">وظایف پیش رو</span>
        </div>
        <button className="text-[#0A0A0A]  font-bold flex items-center gap-x-2">
          <span>بیشتر</span>
          <span>
            <IoIosArrowBack className="text-lg" />
          </span>
        </button>
      </div>
      <div>
        <div className="border p-5 rounded-xl border-gray-200 my-5">
          <p className="text-[#0A0A0A] font-medium">بازدید منزل-علی رضایی</p>
          <div className="flex items-center gap-x-1 mt-2 text-[#737373] text-sm ">
            <span>
              <IoCalendarClearOutline className="" />
            </span>
            <span className="flex items-center gap-x-1">
              <span>امروز</span>
              {`${toPersianNumbers(15)}:${toPersianNumbers(0)}${toPersianNumbers(0)}`}
            </span>
          </div>
        </div>
      </div>
    </div>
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

function ShowFolderModal({ setModalName, modalName }: ClientDetailModalProps) {
  const defaultValues = {
    name: "مریم احمدی",
    melliCode: "2480000000",
    phoneNumber: "09171111111",
    status: "فعال",
    address: "تهران . حیابان ولیعصر ",
    numOfFamily: "5 نفر",
    doneFunctions: "160",
  };
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
    control,
  } = useForm<ShowFolderForm>({
    resolver: yupResolver(showFolderSchena),
    mode: "onBlur",
    defaultValues: defaultValues,
  });
  const onSubmit: SubmitHandler<ShowFolderForm> = async (data) => {
    console.log(data);
  };
  return (
    <Modal
      onClose={() => setModalName(null)}
      open={Boolean(modalName)}
      title="پرونده کامل مددجو"
      description="مریم احمدی"
    >
      <CreateForm onSubmit={handleSubmit(onSubmit)}>
        {/* personal information */}
        <div>
          <p className="font-medium text-lg">اطلاعات فردی</p>
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-6">
              <RHFTextField
                errors={errors}
                label="نام و نام خانوادگی"
                name="name"
                register={register}
                isRequire
              />
            </div>
            <div className="col-span-6">
              <RHFTextField
                errors={errors}
                label="کد ملی"
                name="melliCode"
                register={register}
                Icon={<FaPencil />}
                isRequire
              />
            </div>
            <div className="col-span-6">
              <RHFTextField
                errors={errors}
                label="شماره تماس"
                name="phoneNumber"
                register={register}
                Icon={<FaPencil />}
                isRequire
              />
            </div>
            <div className="col-span-6 mt-4">
              <Select
                control={control}
                label="وضعیت"
                name="status"
                options={statusOptions}
              />
            </div>
            <div className="col-span-12">
              <RHFTextField
                errors={errors}
                label="شماره تماس"
                name="address"
                register={register}
                isRequire
              />
            </div>
          </div>
        </div>
        {/*end of personal information */}
        {/* family information */}
        <div>
          <p className="font-medium text-lg">اطلاعات خانواده</p>
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-6">
              <RHFTextField
                errors={errors}
                label="تعداد اعضای خانواده"
                name="numOfFamily"
                register={register}
                isRequire
              />
            </div>
            <div className="col-span-6">
              <RHFTextField
                errors={errors}
                label="تعداد اعضای خانواده"
                name="numOfFamily"
                register={register}
                isRequire
              />
            </div>
            <div className="col-span-6">
              <RHFTextField
                errors={errors}
                label="تعداد اعضای خانواده"
                name="numOfFamily"
                register={register}
                isRequire
              />
            </div>
            <div className="col-span-6">
              <RHFTextField
                errors={errors}
                label="وظایف انجام شده"
                name="doneFunctions"
                register={register}
                Icon={<FaPencil />}
                isRequire
              />
            </div>
          </div>
        </div>
        {/*end of family information */}
        {/* malli information and helps recived */}
        <div>
          <p className="font-medium text-lg">اطلاعات مالی و کمک های دریافتی</p>
          <div className="grid grid-cols-2 gap-x-6">
            <div className=" flex items-center justify-between">
              <div>
                <p>مجموع کمک های دریافتی</p>
                <p>12,5000,000 تومان</p>
              </div>
              <div>
                <FaPencil />
              </div>
            </div>
            <div className=" flex items-center justify-between">
              <div>
                <p>تعداد سبد های دریافتی</p>
                <p>8 سبد</p>
              </div>
              <div>
                <FaPencil />
              </div>
            </div>
          </div>
        </div>
        {/*end of malli information and helps recived */}
        {/* last helps recived */}
        <div>
          <p>اخرین کمک های دریافتی</p>
          <div className=" flex items-center justify-between">
            <span>سبد کالای ماه رمضان</span>
            <span>تاریخ</span>
          </div>
        </div>
        {/*end of last helps recived */}

        <div className="flex items-center justify-between gap-x-6">
          <SubmitBtn title="ویرایش" icon={<FaPencil />} />
          <CloseBtn title="بستن" onClose={() => setModalName(null)} />
        </div>
      </CreateForm>
    </Modal>
  );
}

function EditInformationModal({
  setModalName,
  modalName,
}: ClientDetailModalProps) {
  return (
    <Modal
      onClose={() => setModalName(null)}
      open={Boolean(modalName)}
      title="جزییات مددجو"
    >
      <p>edit information modal</p>
    </Modal>
  );
}
