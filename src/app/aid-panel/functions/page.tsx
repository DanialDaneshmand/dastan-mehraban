"use client";

import BreadCrumbs from "@/ui/BreadCrumbs";
import Modal from "@/ui/Modal";
import MoveBackBtn from "@/ui/MoveBackBtn";
import PrintBtn from "@/ui/PrintBtn";
import SearchInput from "@/ui/SearchInput";
import StatusFilter from "@/ui/SelectInput";
import DataTable from "@/ui/Table";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, Controller, useForm } from "react-hook-form";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import { GoPlus } from "react-icons/go";
import { useReactToPrint, UseReactToPrintOptions } from "react-to-print";
import CreateForm from "@/ui/CreateForm";
import { NewFunctionForm, RegisterItemForm } from "@/types/aidPanelFormTypes";
import RHFTextField from "@/ui/RHFTextFeild";
import PersianDate from "@/ui/PersianDateTime";
import Select from "@/ui/Select";
import FunctionsTable from "@/ui/FunctionsTable";
import { FiClock, FiEdit2, FiFileText } from "react-icons/fi";
import { MdOutlineDelete } from "react-icons/md";
import SubmitBtn from "@/ui/SubmitBtn";
import CloseBtn from "@/ui/CloseBtn";
import { FaPencil } from "react-icons/fa6";
// import DatePicker from "react-multi-date-picker";
// import persian from "react-date-object/calendars/persian";
// import persian_fa from "react-date-object/locales/persian_fa";

type RegisterItemModalProps = {
  setModalName: Dispatch<SetStateAction<string | null>>;
  modalName: string | null;
};

const statusOptions = [
  { id: 1, title: "انتخاب کنید ...", value: "" },
  { id: 2, title: "فعال", value: "active" },
  { id: 3, title: "غیر فعال", value: "inactive" },
];

const data = [
  {
    id: 1,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 2,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "ثبت اقدام",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 3,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 4,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 5,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "ثبت اقدام",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 6,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 7,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 8,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "ثبت اقدام",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 9,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 10,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 11,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 12,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 13,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 14,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
  {
    id: 15,
    title: "تحویل سبد کالای ماه رمضان",
    registerDate: "۱۴۰۳/۰۴/۲۴ - ۱۸:۲۸",
    user: "علی رضایی",
    doctor: "مریم احمدی",
    status: "تحویل داده شده",
    mainAction: "ثبت اقدام",
    price: "۱۵۰,۰۰۰ تومان",
  },
];

const schema = yup
  .object({
    functionTitle: yup.string().required("  عنوان وظیفه الزامی است"),
    // registrationDate: yup.string().required("   تاریخ ثبت الزامی است"),
    client: yup.string().required("   نام مددجو الزامی است"),
    aid: yup.string().required("   نام مددجو الزامی است"),
    status: yup.string().required("انتخاب وضعیت الزامی است"),
    preference: yup.string().required("انتخاب اولویت الزامی است"),
  })
  .required();

const redisterItemSchema = yup
  .object({
    itemName: yup.string().required("   نام کالا الزامی است"),
    count: yup.string().required("   مقدار کالا الزامی است"),
    unit: yup.string().required("   واحد کالا الزامی است"),
    price: yup.string().required("قیمت واحد الزامی است"),
  })
  .required();

export default function page() {
  const [isShow, setIsShow] = useState(false);
  const [id, setId] = useState<null | number>(null);
  const [modalName, setModalName] = useState<null | string>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
    control,
  } = useForm<NewFunctionForm>({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<NewFunctionForm> = async (data) => {
    console.log(data);
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };
  const tableRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    content: () => tableRef.current as HTMLDivElement,
    documentTitle: "My Table",
  } as UseReactToPrintOptions);
  const renderModal = () => {
    switch (modalName) {
      case "register-item":
        return (
          <RegisterItemModal
            modalName={modalName}
            setModalName={setModalName}
          />
        );

      default:
        return null;
    }
  };
  return (
    <div className="px-4 sm:px-8 py-6 ">
      {/* header */}
      <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <div>
          <p className="font-bold text-[#414A53]">وظایف</p>
          <div className="block sm:hidden">
            <PersianDate />
          </div>
          <div className=" hidden sm:block">
            <BreadCrumbs title="وظایف" />
          </div>
        </div>
        <div className=" sm:flex sm:items-center sm:gap-x-4 mt-4 sm:mt-0">
          <button
            onClick={() => setIsShow(true)}
            className="flex justify-center w-full items-center gap-x-1 bg-[#F8AC3F] px-5 cursor-pointer py-2 rounded-lg font-medium"
          >
            <span>وظیفه جدید</span>
            <span>
              <GoPlus className="text-xl" />
            </span>
          </button>
          <div className="hidden sm:block">
            <MoveBackBtn />
          </div>
        </div>
      </div>
      {/* search and filter container */}
      <div className="grid grid-cols-12 gap-x-4 gap-y-4 md:gap-y-0 w-full py-6">
        <div className="col-span-12 md:col-span-6 xl:col-span-4 pl-0 order-1">
          <SearchInput
            handleSubmit={handleSearch}
            placeholder="جستجو بر اساس نام و نام خانوادگی ..."
          />
        </div>
        <div className="col-span-6 md:col-span-3 order-3 md:order-2">
          <StatusFilter />
        </div>
        <div className="col-span-6 md:col-span-3 order-4 md:order-3 ">
          <StatusFilter />
        </div>
        <div className="col-span-4 md:col-span-2 order-2 md:order-4 hidden xl:block">
          <PrintBtn handlePrint={handlePrint} />
        </div>
      </div>
      {/* table */}
      <div>
        <FunctionsTable
          id={id}
          setId={setId}
          setModalName={setModalName}
          data={data}
          columns={[]}
          pageSize={5}
          searchPlaceholder="جستجو در نام، شماره تماس..."
        />
        {renderModal()}
      </div>

      {/* modal */}
      {isShow && (
        <Modal
          onClose={() => setIsShow(false)}
          open={isShow}
          title="وظیفه جدید"
          description="اطلاعات کامل و مشخصات وظیفه جدید"
        >
          <CreateForm onSubmit={handleSubmit(onSubmit)}>
            <RHFTextField
              errors={errors}
              label="عنوان وظیفه"
              name="functionTitle"
              register={register}
              isRequire
              placeholder="مثال: تحویل سبد کالای ماه رمضان"
            />
            {/* <div>
              <label className="block text-sm font-bold mb-1">
                * تاریخ ثبت
              </label>
              <Controller
                control={control}
                name="registrationDate"
                rules={{ required: true }}
                render={({ field: { onChange, value } }) => (
                  <DatePicker
                    value={value}
                    onChange={onChange}
                    calendar={persian}
                    locale={persian_fa}
                    inputClass="w-full border rounded-md p-2"
                    containerStyle={{ width: "100%" }}
                  />
                )}
              />
            </div> */}
            <RHFTextField
              errors={errors}
              label="مددجو"
              name="client"
              register={register}
              isRequire
              placeholder="نام مددجو"
            />
            <RHFTextField
              errors={errors}
              label="مددکار"
              name="aid"
              register={register}
              isRequire
              placeholder="نام مددکار"
            />

            <Select
              control={control}
              label="وضعیت"
              name="status"
              options={statusOptions}
            />
            <Select
              control={control}
              label="اولویت"
              name="preference"
              options={statusOptions}
            />

            <div className="flex items-center gap-x-4 pt-4">
              <button className=" cursor-pointer  bg-[#F8AC3F] w-full py-2 items-center rounded-lg my-2 font-bold flex justify-center gap-x-2">
                <span>ثبت وظیفه</span>
                <GoPlus className="text-xl" />
              </button>
              <button
                onClick={() => setIsShow(false)}
                className=" cursor-pointer bg-gray-400 w-full py-2 items-center rounded-lg my-2 font-bold flex justify-center gap-x-2"
              >
                بستن
              </button>
            </div>
          </CreateForm>
        </Modal>
      )}
    </div>
  );
}

function RegisterItemModal({
  setModalName,
  modalName,
}: RegisterItemModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<RegisterItemForm>({
    resolver: yupResolver(redisterItemSchema),
    mode: "onBlur",
  });
  const onSubmit: SubmitHandler<RegisterItemForm> = async (data) => {
    console.log(data);
  };
  return (
    <Modal
      onClose={() => setModalName(null)}
      open={Boolean(modalName)}
      title="افزودن اقلام اهدایی"
      description="مشاهده و ویرایش اقلام اهدایی برای تحویل سبد کالا"
    >
      <CreateForm onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-12 gap-x-4 rounded-xl bg-gray-200 p-4">
          <div className="font-medium  col-span-12 flex items-center gap-x-2">
            <span>
              <GoPlus className="text-xl font-medium" />
            </span>
            <span>افزودن قلم جدید : </span>
          </div>

          <div className="col-span-6">
            <RHFTextField
              errors={errors}
              label="نام قلم "
              name="itemName"
              register={register}
              isRequire
              placeholder="مثال : ماکارونی"
            />
          </div>
          <div className="col-span-6">
            <RHFTextField
              errors={errors}
              label="مقدار"
              name="count"
              register={register}
              isRequire
              placeholder="مثال : 5 کیلو گرم"
            />
          </div>
          <div className="col-span-6">
            <RHFTextField
              errors={errors}
              label="واحد"
              name="unit"
              register={register}
              isRequire
              placeholder="مثال : کیلو گرم"
            />
          </div>
          <div className="col-span-6">
            <RHFTextField
              errors={errors}
              label="قیمت واحد (تومان)"
              name="price"
              register={register}
              isRequire
            />
          </div>
        </div>
        <div className="flex items-center justify-between gap-x-6 mt-6">
          <SubmitBtn
            title="اضافه کردن"
            icon={<GoPlus className="text-xl font-medium" />}
          />
          <CloseBtn title="بستن" onClose={() => setModalName(null)} />
        </div>
      </CreateForm>
    </Modal>
  );
}
