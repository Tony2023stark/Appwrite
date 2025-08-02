"use client"


import { useRouter} from 'next/navigation'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {Form,} from "@/components/ui/form"
import CustomFormField from "../customForm/CustomFormField"
import SubmitButton from "../SubmitButton"
import { useState } from "react"
import { UserFormValidation } from "@/lib/userValidation"
import { createUser } from "@/lib/actions/patient.action"

export const enum FormFieldType {
  INPUT = 'input',
  TEXTAREA = 'textarea',
  PHONE_INPUT = 'phone_input',
  SELECT = 'select',
  CHECKBOX = 'checkbox',
  DATE_PICKER = 'datePicker',
  SKELETON = 'skeleton'

}


 function PatientForm() {
   const router = useRouter();
const [isLoading, setIsLoading] = useState(false)

  // 1. Define your form.
  const form = useForm<z.infer<typeof UserFormValidation>>({
    resolver: zodResolver(UserFormValidation),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  })

  // 2. Define a submit handler.
 const onSubmit = async (values: z.infer<typeof UserFormValidation>) => {
    setIsLoading(true);

    try {
      const user = {
        name: values.name,
        email: values.email,
        phone: values.phone,
      };

      const newUser = await createUser(user);

      if (newUser) {
        router.push(`/patients/${newUser.$id}/register`);
      }
    } catch (error) {
      console.log(error);
    }

    setIsLoading(false);
  };
  return(
    <section >
        <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <section>
            <h1 className="text-base lg:text-xl font-semibold text-ellipsis text-cyan-800 mb-2">Hi there👋, Welcome to Maria-care</h1>
            <span className="font-extralight">Schedule your first appointment with us</span>
        </section>
       <CustomFormField control={form.control}
        fieldType={FormFieldType.INPUT}
        name="name" label='Fullname' placeholder='Maria-care' 
        iconSrc='/assets/icons/user.svg'
        iconAlt='user'
       />  
       <CustomFormField control={form.control}
        fieldType={FormFieldType.INPUT}
        name="email" label='Email' placeholder='mariacare56@gmail.com' iconSrc='/assets/icons/email.svg'
        iconAlt='email'
       />  
       <CustomFormField control={form.control}
        fieldType={FormFieldType.PHONE_INPUT}
        name="phone" label='Phone number' placeholder='(+224) 621453648' iconSrc='/assets/icons/user.svg'
        iconAlt='user'
       />  
        <SubmitButton isLoading={isLoading}>Register now</SubmitButton>
      </form>
    </Form>
    </section>
  )
}
export default PatientForm;