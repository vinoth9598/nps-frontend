import { useEffect } from "react";

import { getProfile } from "../services/authService";
import {
  setUser,
  logout,
} from "../redux/authSlice";

import {
  useAppDispatch,
  useAppSelector,
} from "./redux";

const useAuth = () => {
  const dispatch = useAppDispatch();

  const { token, user, isAuthenticated } =
    useAppSelector((state) => state.auth);

  useEffect(() => {
    const loadUser = async () => {
      if (!token || user) {
        return;
      }

      try {
        const data = await getProfile();

        dispatch(setUser(data.user));
      } catch {
        dispatch(logout());
      }
    };

    loadUser();
  }, [token, user, dispatch]);

  return {
    user,
    token,
    isAuthenticated,
  };
};

export default useAuth;