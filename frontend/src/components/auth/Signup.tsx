import Navbar from "../shared/Navbar";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup } from "@/components/ui/radio-group";
import { Link } from "react-router";
const Signup = () => {
  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form className="w-1/2 border border-gray-200 rounded-md p-4 my-10">
          <h1 className="font-bold text-xl mb-5">Sign Up</h1>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="fullname">Full Name</FieldLabel>
              <Input
                id="fullname"
                type="text"
                name="fullname"
                placeholder="Your Name"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                name="email"
                placeholder="name@example.com"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="phoneNumber">Phone Number</FieldLabel>
              <Input
                id="phoneNumber"
                type="text"
                name="phoneNumber"
                placeholder="984xxxxxxx"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input
                id="password"
                type="password"
                name="password"
                placeholder="Enter Password"
              />
            </Field>
            <Field orientation="horizontal">
              <RadioGroup className="flex items-center">
                <div className="flex items-center space-x-2">
                  <Input
                    id="r1"
                    type="radio"
                    name="role"
                    value="student"
                    className="cursor-pointer"
                  />
                  <Label htmlFor="r1">Student</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Input
                    id="r2"
                    type="radio"
                    name="role"
                    value="recruiter"
                    className="cursor-pointer"
                  />
                  <Label htmlFor="r2">Recruiter</Label>
                </div>
              </RadioGroup>
              <Field orientation="horizontal">
                <FieldLabel htmlFor="profile">Profile</FieldLabel>
                <Input
                  id="profile"
                  type="file"
                  accept="image/*"
                  className="cursor-pointer"
                />
              </Field>
            </Field>

            <Field>
              <Button type="submit" className="w-full">
                Signup
              </Button>
            </Field>
            <span className="text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600">
                Login
              </Link>
            </span>
          </FieldGroup>
        </form>
      </div>
    </div>
  );
};

export default Signup;
