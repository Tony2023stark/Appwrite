
import AppointmentForm from "@/components/forms/AppointmentForm";
import Image from "next/image";
import { getPatient } from "@/lib/actions/patient.action";



const NewAppointment= async ({params:{userId}}:SearchParamProps) => {

          const patient = await getPatient(userId)

  return (
    <main className="flex h-screen max-h-screen ">
         <section className="remove-scrollbar container">
           <div className="sub-container max-w-[860px]">
             <div className="flex items-center justify-start gap-2 mb-10">
           <Image
               src="/assets/icons/logo-icon.svg"
               alt="Maria_care Logo"
               width={50}
               height={50}
               className=" h-10 w-fit"
              />
              <span  className="text-bold leading-3 text-xl ">Maria-care</span>
             </div>
               <AppointmentForm type='create' userId={userId} patientId={patient.$id} />
               <div className="text-ellipsis mt-20 flex justify-between">
                 <p>
                   &copy; 2025 Maria-care. 
                 </p>
                
               </div>
           </div>
         </section>
        <Image
           src="/assets/images/doctorappointment.jpg" width={1000} height={1000} alt="patient" 
           className="object-cover overflow-hidden hidden md:flex max-w-[50%]  "/>
       </main>
  )
}

export default NewAppointment