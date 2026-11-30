"use client"

import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { GalleryVerticalEndIcon } from "lucide-react"
import { Eye, EyeOff } from "lucide-react";
import { use, useState } from "react";
export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [showPassword, setShowPassowrd] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <a
              href="/signup"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex size-8 items-center justify-center rounded-md">
                <GalleryVerticalEndIcon className="size-6" />
              </div>
              <span className="sr-only">Acme Inc.</span>
            </a>
            <h1 className="text-xl font-bold">Welcome to Acme Inc.</h1>
          </div>

          <Field>
            <FieldLabel htmlFor="fullName">Full name</FieldLabel>
            <Input
              id="fullName"
              type="fullName"
              placeholder="Enter your full name"
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="food@food.com"
              required
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="email">Password</FieldLabel>
            <div className="relative">
              <Input
                id="email"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassowrd(!showPassword)}
                className="absolute right-2 top-1/2 -translate-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </Field>

          <Field>
            <FieldLabel htmlFor="password">Confirm Password</FieldLabel>
            <div className="relative">
              <Input
                id="email"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Enter your confirm password"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-2 top-1/2 -translate-1/2 text-muted-foreground hover:text-foreground"

              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </Field>

          <Field>
            <Button type="submit">Create Account</Button>
          </Field>
        </FieldGroup>
      </form>
      <FieldDescription className="text-center">
        Already have an account? <a href="/login">Sign in</a>
      </FieldDescription>
    </div>
  )
}
