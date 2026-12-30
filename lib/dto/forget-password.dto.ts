import { IsEmail, IsNotEmpty } from "class-validator";

// Rules run bottom up and only the first failure is shown.
export class ForgetPasswordDto {
  @IsEmail({}, { message: "Enter a valid email, like name@example.com" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;
}
