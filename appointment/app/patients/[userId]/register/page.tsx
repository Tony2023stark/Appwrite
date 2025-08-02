

import RegisterForm from '@/components/forms/RegisterForm'
import { getUser } from '@/lib/actions/patient.action'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Register = async ({params:{userId}}:SearchParamProps) => {
  //We trynna get the user id from the params after authentication
  const user = await getUser(userId);


  return (
    <main className="flex h-screen max-h-screen ">
      <section className="remove-scrollbar container ">
        <div className="sub-container max-w-[860px] flex-1  flex-col py-10">
          <div className="flex items-center  gap-2 mb-10">
          <Image
            src="/assets/icons/logo-icon.svg"
            alt="Maria_care Logo"
            width={50}
            height={50}
            className=" h-10 w-fit"
           />
           <span  className="text-bold leading-3 text-xl ">Maria-care</span>
          </div>

              <RegisterForm user={user}/>

              <p className='copyright py-10'>
                &copy; 2025 Maria-care. 
              </p>

        </div>
      </section>
     <Image
        src="/assets/images/hospita.jpg" width={1000} height={1000} alt="patient" className="side-image hidden lg:flex max-w-[45%]  "/>
    </main>
  )
}

export default Register
