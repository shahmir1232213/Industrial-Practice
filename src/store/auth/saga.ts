import {
  put,
  takeEvery,
  call,
} from 'redux-saga/effects';

import * as apis from '../../network/apis/auth';

import {
  loginRequest,
  loginResponse,
  setLoginErrMsg,
} from './slice';

interface LoginAction {
  payload: {
    data: {
      email: string;
      password: string;
      device_id: string;
      fcm_token: string;
    };
  };
}

function* loginSaga({ payload }: LoginAction) {
  try {
    yield call(apis.login, payload.data);

    // Keep spinner visible for 2 seconds
    // so we can clearly see it during practice.
    yield new Promise(resolve =>
      setTimeout(resolve, 2000),
    );

    yield put(loginResponse());
  } catch (err: any) {
    yield put(
      setLoginErrMsg(
        err.response?.data?.message || 'Login failed',
      ),
    );
  }
}

export default function* authSagas() {
  yield takeEvery(
    loginRequest.type,
    loginSaga,
  );
}