import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '../../../store';
import {
  loginRequest,
} from '../../../store/auth/slice';
import type { AuthState } from '../../../store/auth/slice';

import LoadingSpinner from '../../../components/Loading-Spinner/index';

const Login = (): JSX.Element => {
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const {
    loginErrMsg,
    isLoginLoading,
    isButtonLoading,
  } = useSelector(
    (state: RootState): AuthState => state.auth,
  );

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ): void => {
    event.preventDefault();

    dispatch(
      loginRequest({
        data: {
          email,
          password,
          device_id: 'dummy-device-id',
          fcm_token: 'dummy-token',
        },
      }),
    );
  };

  return (
    <div>
      {!isLoginLoading ? (
        <>
          <h1>Login</h1>

          {loginErrMsg && <p>{loginErrMsg}</p>}

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email">Email</label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={event => setEmail(event.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="password">Password</label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={event =>
                  setPassword(event.target.value)
                }
                required
              />
            </div>

            <button
              type="submit"
              disabled={isButtonLoading}
            >
              {isButtonLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </>
      ) : (
        <LoadingSpinner />
      )}
    </div>
  );
};

export default Login;