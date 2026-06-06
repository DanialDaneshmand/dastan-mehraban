"use client";

import useMoveBack from "@/hooks/useMoveBack";
import { FaArrowLeft } from "react-icons/fa6";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { AttractClientForm } from "@/types/aidPanelFormTypes";
import CreateForm from "@/ui/CreateForm";
import RHFTextField from "@/ui/RHFTextFeild";
import MoveBackBtn from "@/ui/MoveBackBtn";
import JalaliDatePicker from "@/ui/JalaliDateInput";

const schema = yup
  .object({
    branch: yup.string().required(" نام شعبه الزامی است"),
    folder: yup.string().required("  شماره پرونده الزامی است"),
    appendix: yup.string().required("  شماره پیوست الزامی است"),
    name: yup.string().required("نام و نام خانوادگی الزامی است"),
    nationality: yup.string().required("تابعیت الزامی است"),
    unsupported: yup
      .string()
      .required("تعداد پرونده های غیر حمایتی الزامی است"),
    supported: yup.string().required("تعداد پرونده های حمایتی الزامی است"),
    education: yup.string().required("تحصیلات الزامی است"),
    mobile: yup.string().required("شماره تماس الزامی است"),
    mobileModifier: yup.string().required("شماره تماس معرف الزامی است"),
    modifier: yup.string().required("نام معرف الزامی است"),
    statusOfHealth: yup.string().required("انتخاب وضعیت سلامت الزامی است"),
    statusOfHome: yup.string().required("انتخاب وضعیت مسکن الزامی است"),
    statusOfIndemnity: yup.string().required("انتخاب وضعیت بیمه الزامی است"),
    countOfFamily: yup
      .string()
      .required("وارد کردن تعداد اعضای خانواده به همراه سن الزامی است"),
    expertiseTheory: yup.string().required("نظریه کارشناسی الزامی است "),
    part: yup.string().required("وارد کردن واحد مقصد الزامی است"),
    reasonAssignment: yup.string().required("دلیل ارجاع الزامی است"),
    membershipDate: yup.string().required("تاریخ ثبت الزامی است "),
  })
  .required();

export default function page() {
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
    control,
  } = useForm<AttractClientForm>({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });
  const onSubmit: SubmitHandler<AttractClientForm> = async (data) => {
    console.log(data);
  };
  return (
    <div className="px-4 md:px-8 py-6">
      {/* page title */}
      <div className="flex justify-between items-center  ">
        <div>
          <p className="text-xl font-medium">فرم جذب پرونده مددجویی</p>
          <p className="text-xs mt-2 ">فرم ورودی سازمان خیریه دستان مهربان</p>
        </div>
        <MoveBackBtn />
      </div>
      {/* end of page title */}
      <CreateForm onSubmit={handleSubmit(onSubmit)}>
        {/* folder information */}
        <div className="p-4 bg-white my-6 rounded-xl">
          <p className="text-lg font-bold">اطلاعات پرونده</p>
          <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 px-2 gap-x-3">
            <div className="h-full flex items-start">
              <RHFTextField
                errors={errors}
                isRequire
                label="شعبه"
                name="branch"
                placeholder="نام شعبه"
                register={register}
              />
            </div>
            <div className=" h-full flex items-start">
              <RHFTextField
                errors={errors}
                isRequire
                label="پرونده"
                name="folder"
                placeholder="شماره پرونده"
                register={register}
              />
            </div>
            <div className="h-full flex items-start">
              <RHFTextField
                errors={errors}
                isRequire
                label="پیوست"
                name="appendix"
                placeholder="شماره پیوست"
                register={register}
              />
            </div>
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
          </div>
        </div>
        {/* end of folder information */}
        {/* personal information */}
        <div className="p-4 bg-white my-6 rounded-xl">
          <p className="text-lg font-bold">اطلاعات پرونده</p>
          <div>
            <div className=" grid grid-cols-1 sm:grid-cols-3 px-2 gap-x-3">
              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="نام و نام خانوادگی"
                  name="name"
                  placeholder="نام کامل مددجو"
                  register={register}
                />
              </div>
              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="تابعیت"
                  name="nationality"
                  placeholder="ایرانی / غیر ایرانی"
                  register={register}
                />
              </div>
              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="نام و نام خانوادگی"
                  name="name"
                  placeholder="نام کامل مددجو"
                  register={register}
                />
              </div>

              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="تعداد پرونده غیر حمایتی"
                  name="unsupported"
                  placeholder="تعداد"
                  register={register}
                />
              </div>
              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="تعداد پرونده حمایتی"
                  name="supported"
                  placeholder="تعداد"
                  register={register}
                />
              </div>
              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="نام و نام خانوادگی"
                  name="name"
                  placeholder="نام کامل مددجو"
                  register={register}
                />
              </div>
              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="تحصیلات"
                  name="education"
                  placeholder="مثال : دیپلم"
                  register={register}
                />
              </div>
              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="شماره تماس"
                  name="mobile"
                  register={register}
                />
              </div>
              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="شماره تماس"
                  name="mobile"
                  register={register}
                />
              </div>
            </div>
            <div className=" grid grid-cols-1 sm:grid-cols-2 px-2 gap-x-3">
              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="شماره تماس معرف"
                  name="mobileModifier"
                  register={register}
                />
              </div>
              <div>
                <RHFTextField
                  errors={errors}
                  isRequire
                  label="معرف"
                  name="modifier"
                  register={register}
                />
              </div>
            </div>
          </div>
        </div>
        {/*end of  personal information */}
        {/* status of home and health */}
        <div className="p-4 bg-white my-6 rounded-xl">
          <p className="text-lg font-bold">وضعیت مسکن و سلامت</p>
          <div className=" grid grid-cols-1  sm:grid-cols-3 px-2 gap-x-3">
            <div>
              <RHFTextField
                errors={errors}
                isRequire
                label="وضعیت مسکن"
                name="statusOfHome"
                placeholder="وضعیت مسکن"
                register={register}
              />
            </div>
            <div>
              <RHFTextField
                errors={errors}
                label="اجاره بها (تومان)"
                name="folder"
                placeholder="0"
                register={register}
              />
            </div>
            <div>
              <RHFTextField
                errors={errors}
                label="ودیعه (تومان)"
                name="appendix"
                placeholder="0"
                register={register}
              />
            </div>
            <div>
              <RHFTextField
                errors={errors}
                isRequire
                label="وضعیت سلامت"
                name="statusOfHealth"
                placeholder="وضعیت سلامت"
                register={register}
              />
            </div>
            <div>
              <RHFTextField
                errors={errors}
                isRequire
                label="وضعیت بیمه"
                name="statusOfIndemnity"
                placeholder="وضعیت بیمه"
                register={register}
              />
            </div>
            <div>
              <RHFTextField
                errors={errors}
                label="ارگان های حمایت کننده"
                name="supportedOrgans"
                placeholder="کمیته امداد . بهزیستی و ..."
                register={register}
              />
            </div>
          </div>
        </div>
        {/*end of status of home and health */}
        {/* count of family */}
        <div className="p-4 bg-white my-6 rounded-xl">
          <p className="text-lg font-bold">اعضای خانواده </p>
          <div className="  px-2">
            <div>
              <RHFTextField
                errors={errors}
                isRequire
                label="تعداد اعضای خانواده به همراه سن"
                name="countOfFamily"
                placeholder="مثال : همسر(40 ساله ) . پسر(12ساله) "
                register={register}
              />
            </div>
          </div>
        </div>
        {/*end of count of family */}
        {/*expertise theory */}
        <div className="p-4 bg-white my-6 rounded-xl">
          <p className="text-lg font-bold">نظریه کارشناسی </p>
          <div className="  px-2">
            <div>
              <RHFTextField
                errors={errors}
                isRequire
                label="شرایط زندگی و وضعیت اشتغال و مجموع درامد اعضای خانواده از نظر کارشناس مددکاری"
                name="expertiseTheory"
                placeholder="توضیحات کامل کارشناس ..."
                register={register}
              />
            </div>
          </div>
        </div>
        {/*end of expertise theory */}
        {/* client history assignment */}
        <div className="p-4 bg-white my-6 rounded-xl">
          <p className="text-lg font-bold">سوابق ارجاع </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-3 px-2">
            <div>
              <RHFTextField
                errors={errors}
                isRequire
                label="واحد مقصد"
                name="part"
                placeholder="واحد درمان"
                register={register}
              />
            </div>
            <div>
              <RHFTextField
                errors={errors}
                isRequire
                label="دلیل ارجاع"
                name="reasonAssignment"
                placeholder="توضیحات مختصر برای دلیل ارجاع ..."
                register={register}
              />
            </div>
            <div>
              <RHFTextField
                errors={errors}
                isRequire
                label="دلیل ارجاع"
                name="reasonAssignment"
                placeholder="توضیحات کامل کارشناس ..."
                register={register}
              />
            </div>
          </div>
        </div>
        {/*end of client history assignment */}
        <div className="flex justify-end py-4">
          <div className="flex gap-x-6">
            <button className="py-2 w-40 rounded-lg bg-[#F8AC3F] font-medium">
              ثبت نهایی پرونده
            </button>
            <button className="py-2 w-40 rounded-lg bg-white font-medium">
              انصراف
            </button>
          </div>
        </div>
      </CreateForm>
    </div>
  );
}
