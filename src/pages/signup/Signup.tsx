import { useAuthContext } from "@/context/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { AuthError } from "@supabase/supabase-js";

function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [error, setError] = useState<AuthError | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const navigate = useNavigate();

  const { signup, session } = useAuthContext();

  async function handleSignupSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const { error } = await signup(email, password, firstName, lastName);
    if (password !== confirmPassword) {
      setValidationError("password do not match");
      setIsSubmitting(false);
      return;
    }
    if (error) {
      setError(error);
    } else {
      navigate("/dashBoard");
    }
    setValidationError("");

    setIsSubmitting(false);
  }

  if (session) {
    return (
      <div>
        <p>you are logedin </p>
        <Button
          onClick={() => {
            navigate("/dashBoard");
          }}
        >
          dashboard
        </Button>
      </div>
    );
  } else {
    return (
      <div className=" flex justify-center mt-20">
        <Card className=" w-full max-w-sm">
          <CardHeader>
            <CardTitle>Create new account</CardTitle>
            <CardDescription>Enter your email below to create a new account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignupSubmit}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                    }}
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="firstname">firstname</Label>
                  <Input
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                    }}
                    id="firstname"
                    type="firstname"
                    placeholder="firstname"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastname">lastname</Label>
                  <Input
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                    }}
                    id="lastname"
                    type="text"
                    placeholder="lastname"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    {/* <a href="#" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                      Forgot your password?
                    </a> */}
                  </div>
                  <Input
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                    }}
                    id="password"
                    type="password"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="confirmPassword">confirm Password</Label>
                    {/* <a href="#" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                      Forgot your password?
                    </a> */}
                  </div>
                  <Input
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                    }}
                    id="confirmPassword"
                    type="password"
                    required
                  />
                </div>
              </div>
              {error && <p>{error.message}</p>}
              {validationError && <p>{validationError}</p>}
              <Button type="submit" disabled={isSubmitting} className="mt-5 w-full ">
                signup
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }
}

export default Login;
