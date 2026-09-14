interface AuthState {
  accessToken: string | null;
  isAuthenticated: boolean;
}

interface User {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
}

interface AuthResponse {
  pendingToken: string;
  message: string;
}

interface ResetPasswordResponse {
  pendingToken: string;
  message: string;
}

interface RegisterResponse {
  message: string;
}

interface ConfirmResetPasswordResponse {
  message: string;
}

interface ChangePasswordResponse {
  message: string;
}

interface VerifyOTPResponse {
  accessToken: string;
}
