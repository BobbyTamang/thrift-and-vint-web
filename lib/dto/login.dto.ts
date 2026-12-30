import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

// Rules run bottom up and only the first failure is shown.
export class LoginDto {
  @IsEmail({}, { message: "Enter a valid email, like name@example.com" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @MinLength(8, { message: "Password must be at least 8 characters" })
  @IsNotEmpty({ message: "Password is required" })
  password!: string;
}
