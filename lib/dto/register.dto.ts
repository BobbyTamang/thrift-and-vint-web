import { IsEmail, IsNotEmpty, Matches, MinLength } from "class-validator";

// Rules run bottom up and only the first failure is shown.
export class RegisterDto {
  @IsEmail({}, { message: "Enter a valid email, like name@example.com" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @Matches(/^(?=.*[A-Z])(?=.*\d).+$/, {
    message: "Add at least one capital letter and one number",
  })
  @MinLength(8, { message: "Password must be at least 8 characters" })
  @IsNotEmpty({ message: "Password is required" })
  password!: string;
}
