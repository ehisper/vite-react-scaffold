import axios from "../utils/request";

export interface Response {
  rc: number;
  mc: string;
  msg: string;
  result: any;
}
type PaginationParams = {
  page?: string;
  size?: string;
};
type GetUserByInviterParams = {
  inviter?: string;
} & PaginationParams;
type GetReputaionRecordsParams = {
  address?: string;
  templateId?: string;
} & PaginationParams;
type GetReputaionInfoParams = {
  address: string;
}

export const getReputaionRecords = (
  getReputaionRecordsParams: GetReputaionRecordsParams
): Promise<Response> => {
  return axios({
    method: "GET",
    url: `/public/reputation/myReputation/records`,
    params: getReputaionRecordsParams,
  });
};
export const getReputaionInfo = (
  getReputaionInfoParams: GetReputaionInfoParams
): Promise<Response> => {
  return axios({
    method: "GET",
    url: `/public/reputation/myReputation`,
    params: getReputaionInfoParams,
  });
};

export const getAttestationSize = (
  getReputaionInfoParams: GetReputaionInfoParams
): Promise<Response> => {
  return axios({
    method: "GET",
    url: `/public/reputation/myReputation/attestationsSize`,
    params: getReputaionInfoParams,
  });
};


export const getReferralCodeInfo = (
  getReputaionInfoParams: GetReputaionInfoParams
): Promise<Response> => {
  return axios({
    method: "GET",
    url: `/public/reputation/myReferralInfo`,
    params: getReputaionInfoParams,
  });
};

export const agreeReferral = (
  getReputaionInfoParams: GetReputaionInfoParams
): Promise<Response> => {
  return axios({
    method: "GET",
    url: `/public/reputation/referralSignUp`,
    params: getReputaionInfoParams,
  });
};

export const getUsersByInviter = (
  getUserByInviterParams: GetUserByInviterParams
): Promise<Response> => {
  return axios({
    method: "GET",
    url: `/public/reputation/getUsersByInviter`,
    params: getUserByInviterParams,
  });
};