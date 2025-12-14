export const validateCredentialsLogin = (email: string, password: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isEmailValid = emailRegex.test(email.trim());
  const isPasswordValid = password.trim().length > 8;

  return isEmailValid && isPasswordValid;
};

type ValidationResult = {
  valid: boolean;
  error?: string;
};

export function validateCredentialsRegister({
  email,
  password,
  fullname,
  birthdate,
}: {
  email: string;
  password: string;
  fullname: string;
  birthdate: Date | null;
}): ValidationResult {
  // Email regex simple y clara
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Password: 1 mayúscula, 1 minúscula, 1 número, 1 símbolo, mínimo 8 caracteres
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  // Fullname: no vacío
  if (!fullname || fullname.trim().length === 0) {
    return { valid: false, error: "fullname is required" };
  }

  // Birthdate: formato YYYY-MM-DD mínimo (o no vacío)
  if (!birthdate) {
    return { valid: false, error: "birthdate is required" };
  }

  // Validar email
  if (!emailRegex.test(email)) {
    return { valid: false, error: "Invalid email format" };
  }

  // Validar password
  if (!passwordRegex.test(password)) {
    return {
      valid: false,
      error:
        "Password must contain at least one uppercase letter, one lowercase letter, one number",
    };
  }

  // Todo está OK
  return { valid: true };
}
