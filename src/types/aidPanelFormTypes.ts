export type FormDataSignin = {
  username: string;
  password: string;
};

export type CreateFormProps = {
  onSubmit: any;
  children: React.ReactNode;
  title?: string;
  isBack?: boolean;
};

export type FormSendOTP = {
  mobile: string;
};

export type ResetForm = {
  password: string | "";
};

export type AttractClientForm = {
  branch: string;
  folder: string;
  appendix: string;
  name: string;
  nationality: string;
  unsupported: string;
  supported: string;
  education: string;
  mobile: string;
  modifier: string;
  mobileModifier: string;
  statusOfHealth: string;
  statusOfHome: string;
  deposit?: string;
  rent?: string;
  statusOfIndemnity: string;
  supportedOrgans?: string;
  countOfFamily: string;
  expertiseTheory: string;
  part: string;
  reasonAssignment: string;
  membershipDate:string;
};

export type NewFunctionForm = {
  functionTitle: string;
  client: string;
  aid: string;
  // registrationDate:any,
  status: string;
  preference: string;
};

export type ClientDetailForm = {
  name: string;
  melliCode: string;
  phoneNumber: string;
  branch: string;
};
export type ShowFolderForm = {
  name: string;
  melliCode: string;
  phoneNumber: string;
  status: string;
  address: string;
  numOfFamily: string;
  doneFunctions: string;
};

export type RegisterNewAssignment = {
  purpose: string;
  reasonOfAssignment: string;
};

export type RegisterItemForm = {
  itemName:string;
  count:string;
  unit:string;
  price:string
};


