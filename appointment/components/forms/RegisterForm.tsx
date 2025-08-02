"use client"

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter} from 'next/navigation'
import { useForm } from "react-hook-form"
import { z } from "zod"
import {Form, FormControl,} from "@/components/ui/form"
import CustomFormField from "../customForm/CustomFormField"
import SubmitButton from "../SubmitButton"
import { useState, useEffect } from "react"
import { PatientFormValidation,  } from "@/lib/userValidation"
import {  registerPatient, getPatient } from "@/lib/actions/patient.action"
import { FormFieldType } from './PatientForms'
import { Doctors, GenderOptions, IdentificationTypes, PatientFormDefaultValues } from '@/constantes'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'
import { Label } from '../ui/label'
import { SelectItem } from '../ui/select'
import Image from 'next/image'
import FileUploder from '../FileUploder'




 const RegisterForm = ({user}:{user: User})=> {
const router = useRouter();
const [isLoading, setIsLoading] = useState(false);
const [isLoadingPatient, setIsLoadingPatient] = useState(true);

type FormValues = z.infer<typeof PatientFormValidation>;

const form = useForm<FormValues>({
    resolver: zodResolver(PatientFormValidation),
    defaultValues: {
      ...PatientFormDefaultValues,
      name: user.name,
      email: user.email,
      phone: user.phone,
      birthDate: new Date(),
      gender: "male",
      identificationType: "Birth Certificate",
      identificationDocument: undefined,
    },
  });

  // Fetch existing patient data
  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        const existingPatient = await getPatient(user.$id);
        
        if (existingPatient && existingPatient.documents && existingPatient.documents.length > 0) {
          const patientData = existingPatient.documents[0];
          
          // Reset form with existing data
          form.reset({
            ...PatientFormDefaultValues,
            name: patientData.name,
            email: patientData.email,
            phone: patientData.phone,
            birthDate: new Date(patientData.birthDate),
            gender: patientData.gender,
            address: patientData.address,
            occupation: patientData.occupation,
            emergencyContactName: patientData.emergencyContactName,
            emergencyContactNumber: patientData.emergencyContactNumber,
            primaryPhysician: patientData.primaryPhysician,
            insuranceProvider: patientData.insuranceProvider,
            insurancePolicyNumber: patientData.insurancePolicyNumber,
            allergies: patientData.allergies,
            currentMedication: patientData.currentMedication,
            familyMedicalHistory: patientData.familyMedicalHistory,
            pastMedicalHistory: patientData.pastMedicalHistory,
            identificationType: patientData.identificationType,
            identificationNumber: patientData.identificationNumber,
            treatmentConsent: patientData.treatmentConsent,
            disclosureConsent: patientData.disclosureConsent,
            privacyConsent: patientData.privacyConsent,
          });
        }
      } catch (error) {
        console.error('Error fetching patient data:', error);
      } finally {
        setIsLoadingPatient(false);
      }
    };

    fetchPatientData();
  }, [user.$id, form]);

  // 2. Define a submit handler.
 const onSubmit = async (values: FormValues) => {
    try {
      setIsLoading(true);
      
      let formData;

      if (values.identificationDocument && Array.isArray(values.identificationDocument) && values.identificationDocument.length > 0) {
        formData = new FormData();
        const file = values.identificationDocument[0];
        formData.append('blobFile', file);
        formData.append('fileName', file.name);
      }

      const patientData: RegisterUserParams = {
        userId: user.$id,
        name: values.name,
        email: values.email,
        phone: values.phone,
        birthDate: values.birthDate,
        gender: values.gender,
        address: values.address,
        occupation: values.occupation,
        emergencyContactName: values.emergencyContactName,
        emergencyContactNumber: values.emergencyContactNumber,
        primaryPhysician: values.primaryPhysician,
        insuranceProvider: values.insuranceProvider,
        insurancePolicyNumber: values.insurancePolicyNumber,
        allergies: values.alergies,
        currentMedication: values.currentMedication,
        familyMedicalHistory: values.familyMedicalHistory,
        pastMedicalHistory: values.pastMedicalHistory,
        identificationType: values.identificationType,
        identificationNumber: values.identificationNumber,
        identificationDocument: formData,
        treatmentConsent: values.treatmentConsent || false,
        disclosureConsent: values.disclosureConsent || false,
        privacyConsent: values.privacyConsent || false,
      };

      const patient = await registerPatient(patientData);
      
      if (!patient) {
        throw new Error('Failed to register patient');
      }

      router.push(`/patients/${user.$id}/new-appointment`);
    } catch (error) {
      console.error('Error registering patient:', error);
      // You might want to add some error UI feedback here
    } finally {
      setIsLoading(false);
    }
  };



  return(
    <div>
      {isLoadingPatient ? (
        <div className="flex items-center justify-center min-h-[200px]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-900"></div>
        </div>
      ) : (
        <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 flex-1 max-w-5xl mx-auto">
        {/* Header */}
        <section className='space-y-4 bg-gradient-to-r from-cyan-900/10 to-transparent p-6 rounded-lg'>
            <h1 className="text-xl lg:text-2xl font-bold text-cyan-800 mb-2">You are authenticated 👍</h1>
            <span className="text-gray-500 text-lg">🤖 Let's get to know you better</span>
        </section>
            {/* Personal Information */}
        <section className='space-y-4'>
           <div className='mb-6 border-b border-cyan-800/30 pb-4'>
            <h2 className='text-lg font-semibold text-cyan-800 flex items-center gap-2'>
              <span className="text-xl">🧑‍🔬</span> 
              Personal Information
            </h2>
           </div>
        </section>
        {/* Form input */}

            

       <CustomFormField control={form.control}
        fieldType={FormFieldType.INPUT}
        name="name" label='Fullname' placeholder='Maria-care' iconSrc='/assets/icons/user.svg'
        iconAlt='user'
       />  
        <section className='flex flex-col gap-6 lg:flex-row'>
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
        </section>

        {/* Calendar and Gender */}

        <section className='flex flex-col gap-6 lg:flex-row'>
             <CustomFormField control={form.control}
                    fieldType={FormFieldType.DATE_PICKER}
                    name="birthDate" label='Birthdate'
                   />  

                    <CustomFormField
              fieldType={FormFieldType.SKELETON}
              control={form.control}
              name="gender"
              label="Gender"
              renderSkeleton={(field) => (
                <FormControl>
                  <RadioGroup
                    className="flex h-11 gap-6 xl:justify-between"
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    {GenderOptions.map((option, i) => (
                      <div key={option + i} className="radio-group  ">
                        <RadioGroupItem value={option} id={option} />
                        <Label htmlFor={option} className="cursor-pointer capitalize ">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </FormControl>
              )}
            />
        </section>

        {/* Address and Occupations */}
         <section className='flex flex-col gap-6 lg:flex-row'>
        <CustomFormField control={form.control}
        fieldType={FormFieldType.INPUT}
        name="address" label='Address' placeholder='BP 024 dixiin,Conakry' iconSrc='/assets/icons/email.svg'
        iconAlt='email'
       />  
       <CustomFormField control={form.control}
        fieldType={FormFieldType.INPUT}
        name="occupation" label='Occupation' placeholder='Software Engineer' iconSrc='/assets/icons/user.svg'
        iconAlt='user'
       />  
        </section>

         <section className='flex flex-col gap-6 lg:flex-row'>
        <CustomFormField control={form.control}
        fieldType={FormFieldType.INPUT}
        name="emergencyContactName" label='Emergency name' placeholder='Mariam Camara' iconSrc='/assets/icons/email.svg'
        iconAlt='email'
       />  
       <CustomFormField control={form.control}
        fieldType={FormFieldType.PHONE_INPUT}
        name="emergencyContactNumber" label='Emergency Phone number' placeholder='(+224) 621453648' iconSrc='/assets/icons/user.svg'
        iconAlt='user'
       />  
        </section>

                      {/* Medical Information */}
        <section className='space-y-4'>
           <div className='mb-6 border-b border-cyan-800/30 pb-4'>
            <h2 className='text-lg font-semibold text-cyan-800 flex items-center gap-2'>
              <span className="text-xl">💉</span> 
              Medical Information
            </h2>
           </div>
        </section>

         <div className="bg-cyan-900/10 p-6 rounded-lg space-y-6 mb-8">
         <CustomFormField
            fieldType={FormFieldType.SELECT}
            control={form.control}
            name="primaryPhysician"
            label="Primary care physician"
            placeholder="Select a physician"
          >
            {Doctors.map((doctor, i) => (
              <SelectItem key={doctor.profession + i} value={doctor.profession}>
                <div className="flex cursor-pointer text-white hover:text-cyan-900 items-center gap-2">
                  <Image
                    src={doctor.image}
                    width={32}
                    height={32}
                    alt="doctor"
                    className="rounded-full border border-dark-500"
                  />
                  <p>{doctor.profession}</p>
                </div>
              </SelectItem>
            ))}
          </CustomFormField>

        <section className='flex flex-col gap-6 lg:flex-row'>
        <CustomFormField control={form.control}
        fieldType={FormFieldType.INPUT}
        name="insuranceProvider" label='Insurance provider' placeholder='Maria_Insurance'
       />  
       <CustomFormField control={form.control}
        fieldType={FormFieldType.INPUT}
        name="insurancePolicyNumber" label='Insurance Policy Number' placeholder='02435maria786'
       />  
        </section>

         <section className='flex flex-col gap-6 lg:flex-row'>
        <CustomFormField control={form.control}
        fieldType={FormFieldType.TEXTAREA}
        name="alergies" label='Alergies' placeholder='Paracetamol, tot, banku, meat, fufu' 
       />  
       <CustomFormField control={form.control}
        fieldType={FormFieldType.TEXTAREA}
        name="currentMedication" label='Current Medication' placeholder='Treatment of cough'/>  
        </section>

         <section className='flex flex-col gap-6 lg:flex-row'>
        <CustomFormField control={form.control}
        fieldType={FormFieldType.TEXTAREA}
        name="familyMedicalHistory" label='Family Medical History' placeholder='Father had alzheimer' 
       />  
       <CustomFormField control={form.control}
        fieldType={FormFieldType.TEXTAREA}
        name="pastMedicationHistory" label='Past medication' placeholder='doxicycline, paracetamol' 
       />  
        </section>
        </div>

         <section className='space-y-4'>
           <div className='mb-6 border-b border-cyan-800/30 pb-4'>
            <h2 className='text-lg font-semibold text-cyan-800 flex items-center gap-2'>
              <span className="text-xl">🪪</span> 
              Identification & Verification
            </h2>
           </div>
        </section>

        <section className='flex gap-6 lg:flex-row  flex-col bg-cyan-900/10 p-6 rounded-lg'>
         <CustomFormField
            fieldType={FormFieldType.SELECT}
            control={form.control}
            name="identificationType"
            label="Identification type"
            placeholder="Select an identification type"
            
          >
            {IdentificationTypes.map((type) => (
              <SelectItem key={type} value={type} className='text-cyan-50 hover:text-cyan-800'>
                {type}
              </SelectItem>
            ))}
          </CustomFormField>

         
       <CustomFormField control={form.control}
        fieldType={FormFieldType.INPUT}
        name="identificationNumber" label='Identification number' placeholder='098'
       />  

            </section>
           <CustomFormField control={form.control}
                    fieldType={FormFieldType.SKELETON}
                    name="identificationDocument" label='Scanned your identification' 
                    renderSkeleton={(field)=>(
                      <FormControl>
                        <FileUploder files={field.value} onChange={field.onChange} />
                      </FormControl>
                    )}
                   />  

                    <section className='space-y-4'>
           <div className='mb-6 border-b border-cyan-800/30 pb-4'>
            <h2 className='text-lg font-semibold text-cyan-800 flex items-center gap-2'>
              <span className="text-xl">🔏</span> 
              Privacy Consent
            </h2>
           </div>
        </section>

        <div className="bg-cyan-900/10  p-6 rounded-lg space-y-4">
        <CustomFormField control={form.control}
        fieldType={FormFieldType.CHECKBOX}
        name="treatmentConsent" label='I consent to the treatment' 
       />  
       <CustomFormField control={form.control}
        fieldType={FormFieldType.CHECKBOX}
        name="disclosureConsent" label='I disclosure to the consent of information' placeholder='098'
       />  
       <CustomFormField control={form.control}
        fieldType={FormFieldType.CHECKBOX}
        name="privacyConsent" label='I consent to the privacy policy' placeholder='098'
       />  

        
        <SubmitButton isLoading={isLoading}>Submit Your Information</SubmitButton>
        </div>
      </form>
    </Form>
    )}
    </div>
  )}
export default RegisterForm;