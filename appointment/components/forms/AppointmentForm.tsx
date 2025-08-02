"use client"

import { useRouter} from 'next/navigation'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {Form,} from "@/components/ui/form"
import CustomFormField from "../customForm/CustomFormField"
import SubmitButton from "../SubmitButton"
import Image from 'next/image'
import { SelectItem } from '../ui/select'
import { useState } from "react"
import { getAppointmentSchema} from "@/lib/userValidation"
import { FormFieldType } from './PatientForms'
import {Doctors} from '@/constantes'
import { createAppointment, updateAppointment } from '@/lib/actions/appointment'
import { Appointment } from '@/types/appwrite.types'





 const  AppointmentForm = ({userId, patientId, type, appointment, setOpen}:{

   userId:string, patientId:string, appointment?: Appointment,
   setOpen: (open: boolean) => void;
   type:'create'| 'cancel'|'schedule'}) =>{

   const router = useRouter();
   const [isLoading, setIsLoading] = useState(false)

    let buttonLabel;

    switch(type) {
                case 'cancel':
                    buttonLabel = 'Cancel appointment';
                    break;
                case 'create':
                    buttonLabel = 'Create appointment';
                    break;
                case 'schedule':
                    buttonLabel = 'Schedule appointment';
                    break;
                default:
                    'You need to do an action here'
                    break;
               }

        const AppointmentFormValidation = getAppointmentSchema(type);

  // 1. Define your form.
  const form = useForm<z.infer<typeof AppointmentFormValidation >>({
    resolver: zodResolver(AppointmentFormValidation),
    defaultValues: {
      primaryPhysician:  appointment?.primaryPhysician || "",
      schedule: appointment
        ? new Date(appointment?.schedule!)
        : new Date(Date.now()),
      reason: appointment ? appointment.reason : "",
      note: appointment?.note || "",
      cancellationReason: appointment?.cancellationReason || "",
    }})

  // 2. Define a submit handler.
 const onSubmit = async (values: z.infer<typeof AppointmentFormValidation >) => {
  setIsLoading(true);
  
  // Improved status handling
  const status = type === 'schedule' ? 'scheduled' 
               : type === 'cancel' ? 'cancelled'
               : type === 'create' ? 'pending'
               : 'pending';

  try {
    if (type === 'create' && patientId) {
      const appointmentData = {
        userId,
        patient: patientId,
        primaryPhysician: values.primaryPhysician,
        schedule: new Date(values.schedule),
        reason: values.reason!,
        note: values.note,
        status: status as Status,
      }
       

        const appointment = await createAppointment(appointmentData);
        if(appointment){
          form.reset();
          router.push(`/patients/${userId}/new-appointment/success?appointmentId=${appointment.$id}`);
        }
    } else if (type === 'schedule') {
      // Add specific handling for schedule
      const appointmentUpdate = {
        userId,
        appointmentId: appointment?.$id!,
        appointment: {
          primaryPhysician: values?.primaryPhysician,
          schedule: new Date(values?.schedule),
          status: 'scheduled', // Force status to scheduled
          cancellationReason: values?.cancellationReason
        },
        type
      };
      
      const updatedAppointment = await updateAppointment(appointmentUpdate);
      
      if (updatedAppointment) {
        setOpen && setOpen(false);
        form.reset();
      }
    } else {
      // Handle cancel case
      const appointmentUpdate = {
        userId,
        appointmentId: appointment?.$id!,
        appointment: {
          primaryPhysician: values?.primaryPhysician,
          schedule: new Date(values?.schedule),
          status: status as Status,
          cancellationReason: values?.cancellationReason
        },
        type
      };

      const updatedAppointment = await updateAppointment(appointmentUpdate);
      
      if (updatedAppointment) {
        setOpen && setOpen(false);
        form.reset();
      }
    }
  } catch (error) {
    console.log(error);
  }

  setIsLoading(false);
};



  return(
    <section >
        <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
        
        { type === 'create' &&
        <section>
            <h1 className="text-base lg:text-xl font-semibold text-ellipsis text-cyan-900 mb-2">Thanks for getting registered 🙏 </h1>
            <span className="font-extralight">Book your first appointment in 30s with your preferred doctor by filling this form</span>
        </section>
      }
          {
            type !== 'cancel' && (
                <>
 
      <CustomFormField
            fieldType={FormFieldType.SELECT}
            control={form.control}
            name="primaryPhysician"
            label="Choose your healthcare agent"
            placeholder="Select a doctor"
          >
            {Doctors.map((doctor, i) => (
              <SelectItem key={doctor.name + i} value={doctor.name}>
        <div className="flex cursor-pointer text-white    hover:text-cyan-900    items-center gap-2">
              <Image
                    src={doctor.image}
                    width={32}
                    height={32}
                    alt="doctor"
                    className="rounded-full border border-dark-500"
                />
                  <p>{doctor.name}</p>
                  <p>{doctor.profession}</p>
        </div>
              </SelectItem>
            ))}
          </CustomFormField>

          <CustomFormField 
            fieldType={FormFieldType.DATE_PICKER} 
            control={form.control} 
            name='schedule'
            label='Your appointment date'
            showTimeSelect 
            dateFormat='MM/dd/yyyy - h:mm'
            minDate={new Date()}

          filterTime={(time: Date) => {
          const hours = time.getHours();
          return hours >= 9 && hours < 17;
        }}
        minTime={new Date(new Date().setHours(9, 0))}
        maxTime={new Date(new Date().setHours(17, 0))}
        excludeTimes={[
          new Date(new Date().setHours(12, 0)),
        ]}
        filterDate={(date: Date) => {
          const day = date.getDay();
          return day !== 0 && day !== 6; // Exclude weekends
  }}
          />

              <section className='flex flex-col gap-6 xl:flex-row'>
                    <CustomFormField control={form.control}
                    fieldType={FormFieldType.TEXTAREA}
                    name="reason" label='Reason for appointment' 
                    placeholder="Tell us your appointment's reason" 
                    />  
                    <CustomFormField control={form.control}
                    fieldType={FormFieldType.TEXTAREA}
                    name="note" label='Notes' placeholder='Your note' 
                    />  
              </section>

                </>
            )}


              {
                   type == 'cancel' && (
                    <>
                        <CustomFormField control={form.control}
                        fieldType={FormFieldType.TEXTAREA}
                        name="cancellationReason" label='Reason for cancellation' 
                        placeholder='Why do you want to cancel the appointment' 
                        />  
                    </>
                )}
      
        <SubmitButton isLoading={isLoading}className={`${type === 'cancel' ? 'shad-danger-btn' : 'shad-primary-btn'} w-full`} >
                {buttonLabel}

        </SubmitButton>
      </form>
    </Form>
    </section>
  )
}
export default AppointmentForm;