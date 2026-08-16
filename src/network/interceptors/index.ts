export const requestHandler = (request: any) => {
  return request;
};

export const successHandler = (response: any) => {
  return response;
};

export const errorHandler = (error: any) => {
  return Promise.reject(error);
};