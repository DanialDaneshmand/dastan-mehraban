"use client";

import useMoveBack from "@/hooks/useMoveBack";
import AddNewButton from "@/ui/AddNewButton";
import CreateForm from "@/ui/CreateForm";
import Modal from "@/ui/Modal";
import MoveBackBtn from "@/ui/MoveBackBtn";
import { useRef, useState } from "react";
import { FaCircle, FaPencil } from "react-icons/fa6";
import { FiPrinter } from "react-icons/fi";
import { useReactToPrint } from "react-to-print";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import { RegisterNewAssignment } from "@/types/aidPanelFormTypes";
import Select from "@/ui/Select";
import RHFTextField from "@/ui/RHFTextFeild";
import SubmitBtn from "@/ui/SubmitBtn";
import CloseBtn from "@/ui/CloseBtn";
import SignatureField from "@/ui/signatureFeild";

const items = [
  { id: 1, title: "نام و نام خانوادگی" },
  { id: 2, title: "تحصیلات" },
  { id: 3, title: "وضعیت مسکن" },
  { id: 4, title: "معاون" },
  { id: 5, title: "تعداد پرونده های حمایتی" },
  { id: 6, title: "اجاره بها" },
  { id: 7, title: "وضعیت بیمه" },
  { id: 8, title: "تاریخ تولد" },
  { id: 9, title: "تاریخ مراجعه اول" },
  { id: 10, title: "علت پذیرش" },
  { id: 11, title: "وضعیت سلامت" },
  { id: 12, title: "تعداد پرونده های غیر حمایتی" },
  { id: 13, title: "شرایط اسکان" },
  { id: 14, title: "معاونت پرونده غیر حمایتی" },
];

const list = [{ id: 1 }, { id: 2 }, { id: 3 }];
const options = [
  { id: 1, title: "انتخاب واحد", value: "" },
  { id: 2, title: "فعال", value: "active" },
  { id: 3, title: "غیر فعال", value: "inactive" },
];

const apiData = {
  madadkarSign: "https://your-api.com/signs/sign1.png", // امضا شده
  managerSign: null, // هنوز امضا نشده

  deputySign: null, // هنوز امضا نشده
};

const schema = yup
  .object({
    purpose: yup.string().required(" انتخاب واحد مقصد الزامی است"),
    reasonOfAssignment: yup.string().required(" انتخاب واحد مقصد الزامی است"),
  })
  .required();

export default function Page() {
  const [isShow, setIsShow] = useState(false);
  const [sign, setSign] = useState<string>("");
  const moveBack = useMoveBack();
  const componentRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
    control,
  } = useForm<RegisterNewAssignment>({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });
  const onSubmit: SubmitHandler<RegisterNewAssignment> = async (data) => {
    console.log(data);
  };

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: "پرونده مددجو",
    // این خط باعث می‌شود قبل از پرینت، استایل‌های خاص اعمال شوند
    onAfterPrint: () => console.log("چاپ با موفقیت انجام شد"),
  });

  return (
    <div className="py-6 px-4 md:px-8">
      {/* header */}
      <div className="w-full flex justify-between items-center print:hidden mb-6">
        <div>
          <p className="font-bold text-[#414A53] text-lg">
            جزییات پرونده مددجو
          </p>
        </div>
        <MoveBackBtn />
      </div>
      {/* client folder */}
      <div
        ref={componentRef}
        className="bg-white p-4 border border-gray-300 rounded-xl shadow-sm print:shadow-none print:border-none print:p-0"
      >
        {/* personal information */}
        <div className="grid grid-cols-1  md:grid-cols-2 gap-y-3 gap-x-16 border border-gray-300 rounded-lg p-3 shadow-sm">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center my-1 justify-between border-b border-gray-300 pb-1 text-sm"
            >
              <span className="text-gray-500 font-medium">{item.title} : </span>
              <span className="font-medium">علی رضایی</span>
            </div>
          ))}
        </div>
        {/* supported organs */}
        <div className="border border-gray-300 rounded-lg p-3 my-4 shadow-sm">
          <p className="font-medium">ارگان های حمایت کننده :</p>
          <span className=" flex items-center gap-x-1 text-sm mt-3">
            <span>
              <FaCircle fontSize={10} />
            </span>
            <span className="">کمیته امداد امام خمینی</span>
          </span>
        </div>
        {/*financial */}
        <div className="border border-gray-300 rounded-lg p-3 my-4 shadow-sm">
          <p className="font-medium">جهت مالی خانواده به شرح سن :</p>
          <span className=" flex items-center gap-x-1 text-sm mt-3">
            <span className="">
              درامد ماهنه خانواده حدود 5 میلیون تومان از طریق کارهای روزمره پدر
              خانواده است .
            </span>
          </span>
        </div>
        {/*family status */}
        <div className="border border-gray-300 rounded-lg p-3 my-4 shadow-sm">
          <p className="font-medium">
            امور رفاهی و وضعیت اشتغال و اعضای خانواده از نظر تحصیل و سواد و
            شرایط مددکاری :
          </p>
          <span className=" flex items-center gap-x-1 text-sm mt-3">
            <span className="">
              پدر خانواده کارگر ساختمان و به دصورت روزمزد کار میکند و مادر
              خانواده خانه دار است یک فرزند در مقطع راهنمایی تحصیل میکند .
            </span>
          </span>
        </div>
        {/* history of assignment */}
        <div className="border border-gray-300 rounded-lg p-3 my-4 shadow-sm">
          {/* header */}
          <div className="w-full flex flex-col sm:flex-row justify-between items-center  mb-6">
            <div>
              <p className="font-medium  ">سوابق ارجاع مددجو :</p>
            </div>
            <div className="mt-6 sm:mt-0 w-full sm:w-auto">
              <AddNewButton
                onClick={() => setIsShow(true)}
                title="ارجاع جدید"
                className="print:hidden"
              />
              {/* register new assignment modal */}
              {isShow && (
                <Modal
                  onClose={() => setIsShow(false)}
                  open={isShow}
                  title="ثبت ارجاع جدید "
                  description="مددجو را به واحد مورد نظر ارجاع دهید "
                >
                  <CreateForm onSubmit={handleSubmit(onSubmit)}>
                    <Select
                      control={control}
                      label="واحد مقصد"
                      name="purpose"
                      options={options}
                    />
                    <RHFTextField
                      errors={errors}
                      label="دلیل ارجاع"
                      name="reasonOfAssignment"
                      register={register}
                      placeholder="توضیحات مختصر برای دلیل ارجاع ..."
                      isRequire
                    />
                    <RHFTextField
                      errors={errors}
                      label="دلیل ارجاع"
                      name="reasonOfAssignment"
                      register={register}
                      placeholder="توضیحات مختصر برای دلیل ارجاع ..."
                      isRequire
                    />
                    <div className="flex items-center justify-between gap-x-6 mt-8">
                      <SubmitBtn title="ثبت ارجاع" icon={<FaPencil />} />
                      <CloseBtn title="لغو" onClose={() => setIsShow(false)} />
                    </div>
                  </CreateForm>
                </Modal>
              )}
              {/*end of register new assignment modal */}
            </div>
          </div>
          {/* list */}
          <div>
            {list.map((item) => (
              <div
                key={item.id}
                className="border border-gray-300 rounded-lg p-3 my-4 shadow-sm"
              >
                <div className="flex gap-x-2 items-center">
                  <span className="font-medium text-sm">واحد توانمند سازی</span>
                  <div className="bg-green-600 text-white rounded-md text-xs px-2 py-1">
                    {" "}
                    تکمیل شده{" "}
                  </div>
                </div>
                <p className="text-xs text-gray-500 my-1">
                  نیاز به اموزش های مهارتی جهت اشتغال{" "}
                </p>
                <div className="text-xs text-gray-500">
                  <span>تاریخ ارجاع :</span>
                  <span>تاریخ</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* signatures container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {/* لایه مددکار - چون امضا شده، عکس نشان می‌دهد */}
          <SignatureField
            title="نظر کارشناس مددکاری"
            role="مریم احمدی"
            savedSignature={"ddd"}
            canSign={false}
            colorClass="border-blue-200 bg-blue-50/20"
          />

          {/* لایه مدیریت - اگر کاربر فعلی "مدیر" باشد، کانواس نشان می‌دهد */}
          <SignatureField
            title="نظر مدیریت شعبه"
            role="رضا محمودی"
            savedSignature={"ddd"}
            canSign={true} // چون نوبت مدیر است
            colorClass="border-orange-200 bg-orange-50/20"
          />

          {/* لایه معاونت - عریض */}
          <div className="md:col-span-2">
            <SignatureField
              title="تایید معاونت حمایتی"
              role="دکتر حسینی"
              savedSignature={apiData.deputySign}
              canSign={true}
              colorClass="border-emerald-200 bg-emerald-50/20"
            />
          </div>
        </div>
        {/*end of signatures container */}
        {/* btns container */}
        <div className="flex items-center justify-between sm:justify-end gap-x-3  mt-12">
          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-x-1 bg-[#F8AC3F] w-32 cursor-pointer py-2 rounded-lg font-medium"
          >
            <span>چاپ پرونده </span>
            <span>
              <FiPrinter />
            </span>
          </button>
          <button
            onClick={moveBack}
            className="flex items-center gap-x-1 bg-gray-100 w-32 justify-center cursor-pointer py-2 rounded-lg font-medium"
          >
            <span>بازگشت </span>
          </button>
        </div>
      </div>
    </div>
  );
}
