import PatientForm from "@/components/forms/PatientForms";
import Image from "next/image";
import Link from "next/link";
import PassKey from "@/components/PassKey";




export default function Home({searchParams}: SearchParamProps) {
  const isAdmin = searchParams?.admin === 'true';

  return (
    <main className="flex h-screen max-h-screen ">
      {/* OTP Verification for the admin access to the dashboard or Passkey */}
      {isAdmin && <PassKey />}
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
            <PatientForm />
            <div className="text-ellipsis mt-20 flex justify-between">
              <Link href="/about" className="text-gray-800 hover:text-gray-600 text-ellipsis transition-all">
                About-us
              </Link>
              <Link href="/?admin=true" className="text-gray-800 hover:text-gray-800 text-ellipsis">
              Admin
              </Link>

            </div>
              <p className="text-center text-gray-500 text-xs mt-10">
                &copy; 2025 Maria-care. 
              </p>
        </div>
      </section>
     <Image
        src="/assets/images/sister.png" width={1000} height={1000} alt="patient" 
        className="object-cover overflow-hidden hidden md:flex max-w-[50%]  "/>
    </main>
  );
}
