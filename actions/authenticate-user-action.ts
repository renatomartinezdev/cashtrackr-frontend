"use server";
import {cookies} from 'next/headers'
import {redirect} from 'next/navigation'
import { ErrorResponseSchema, LoginSchema } from "@/src/schemas";

type ActionStateType = {
  errors: string[];
};

export async function authenticate(
  prevState: ActionStateType,
  formdata: FormData
) {
  const loginCredentials = {
    email: formdata.get("email"),
    password: formdata.get("password"),
  };

  const auth = LoginSchema.safeParse(loginCredentials);

  if (!auth.success) {
    return {
      errors: auth.error.issues.map((issues) => issues.message),
    };
  }

  const url = `${process.env.API_URL}/auth/login`;
  const req = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      password: auth.data.password,
      email: auth.data.email,
    }),
  });

  const json = await req.json();

  if(!req.ok){
    const {error} = ErrorResponseSchema.parse(json)
    return {
        errors: [error]
    }
  }

  //setear cookies
  cookies().set({
    name:'CASHTRACKR_TOKEN',
    value: json,
    httpOnly: true,
    path: '/'
  })

  redirect('/admin')

  
}
