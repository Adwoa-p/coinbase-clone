import { Link } from "react-router-dom"
import { Button } from "../components/common/button"
import { Input } from "../components/common/input"
import { GoPasskeyFill } from "react-icons/go"
import { FaApple, FaGoogle } from "react-icons/fa6"

function SignIn() {
  return (
    <div className="bg-black/90 min-h-screen text-white">

      {/* Top Left Logo */}
      <div className="p-6">
        <img src="/coinbase_logo.png" alt="logo" className="h-10" />
      </div>

      {/* Centered Sign In Section */}
      <div className="flex justify-center mt-20">
        <div className="w-full max-w-md flex flex-col gap-6">

          {/* Title */}
          <h1 className="text-2xl text-center font-medium">
            Sign in to Coinbase
          </h1>

          {/* Email + Button */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col flex-1">
              <label className="text-sm mb-1">Email</label>
              <Input
                placeholder="Your email address"
                size="medium"
                rounded="large"
              />
            </div>

            <Button
              size="large"
              rounded="large"
              label={
                <span className="mx-40">
                  <p className="font-semibold">Continue</p>
                </span>
              }
              variant="blue"
            />
          </div>

          {/* OR Divider */}
          <div className="flex items-center">
            <div className="grow h-px bg-gray-700"></div>
            <span className="mx-3 text-sm text-gray-400">OR</span>
            <div className="grow h-px bg-gray-700"></div>
          </div>

          {/* Auth Buttons */}
          <div className="flex flex-col gap-4">
            <Button
              size="large"
              rounded="large"
              variant="gray"
              label={
                <span className="flex items-center gap-30 justify-center font-semibold">
                  <GoPasskeyFill /> Sign in with Passkey
                </span>
              }
            />

            <Button
              size="large"
              rounded="large"
              variant="gray"
              label={
                <span className="flex items-center gap-30 justify-center font-semibold">
                  <FaGoogle /> Sign in with Google
                </span>
              }
            />

            <Button
              size="large"
              rounded="large"
              variant="gray"
              label={
                <span className="flex items-center gap-30 justify-center font-semibold">
                  <FaApple /> Sign in with Apple
                </span>
              }
            />
          </div>

          {/* Signup Link */}
          <p className="text-center text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-400">
              Sign up
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default SignIn