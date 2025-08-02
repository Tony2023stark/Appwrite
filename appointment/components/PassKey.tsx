'use client'

import {AlertDialog,AlertDialogAction,AlertDialogCancel,AlertDialogContent,AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, 
} from "@/components/ui/alert-dialog"
import {InputOTP,InputOTPGroup,InputOTPSlot,} from "@/components/ui/input-otp"
import { decryptData, encryptData } from "@/lib/encryption"
import { usePathname, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
// import { encryptData, decryptData } from "@/lib/encryption";

const PassKey = () => {
        const [isOpen, setIsOpen] = useState(true);
        const router = useRouter();
        const path = usePathname();
        const [passKey, setPassKey] = useState('');
        const [error, setError] = useState('');

        const myPassKey = '12345689';

        useEffect(() => {
            const encryptedKey = typeof window !== 'undefined' ? localStorage.getItem('accessKey') : null;
            
            if (encryptedKey) {
                const { data: accessKey, expired } = decryptData(encryptedKey);
                
                if (accessKey === myPassKey && !expired) {
                    setIsOpen(false);
                    router.push("/admin");
                } else {
                    if (expired) {
                        localStorage.removeItem('accessKey');
                    }
                    setIsOpen(true);
                }
            }
        }, [router]);

        const validationPassKey = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
            e.preventDefault();
            
            if (passKey === myPassKey) {
                const encryptedKey = encryptData(passKey, 24); // 24 hours validity
                localStorage.setItem('accessKey', encryptedKey);
                setIsOpen(false);
                router.push("/admin");
            } else {
                setError('Invalid passkey. Please try again!');

        }
    }

    const closeModal = () => {
        setIsOpen(false);
        router.push("/");
     };


  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen} >
  {/* <AlertDialogTrigger>Open</AlertDialogTrigger> */}
  <AlertDialogContent className=' bg-white/5 text-black'>
    <AlertDialogHeader>
      <AlertDialogTitle className=' font-semibold text-xl text-cyan-100 '>Admin Access Verification</AlertDialogTitle>
      <AlertDialogDescription>
        To access the Admin page, please enter your passkey,
         in order to visualize and perform actions on users
      </AlertDialogDescription>
    </AlertDialogHeader>
     <section>
        <InputOTP maxLength={8} onChange={(value) => setPassKey(value)} value={passKey}>
            <InputOTPGroup>
                <InputOTPSlot className='text-lg font-semibold text-rose-500 border-rose-100' index={0} />
                <InputOTPSlot className='text-lg font-semibold text-rose-500 border-rose-100' index={1} />
                <InputOTPSlot className='text-lg font-semibold text-rose-500 border-rose-100' index={2} />
                <InputOTPSlot className='text-lg font-semibold text-rose-500 border-rose-100' index={3} />
                </InputOTPGroup>

                <InputOTPGroup>
                <InputOTPSlot className='text-lg font-semibold text-cyan-500 border-cyan-100' index={4} />
                <InputOTPSlot className='text-lg font-semibold text-cyan-500 border-cyan-100' index={5} />
                <InputOTPSlot className='text-lg font-semibold text-cyan-500 border-cyan-100' index={6} />
                <InputOTPSlot className='text-lg font-semibold text-cyan-500 border-cyan-100' index={7} />
            </InputOTPGroup>
            </InputOTP>
                {error && <p className='shad-error text-base text-left  font-extralight mt-3'>
                    {error}
                    </p>}

     </section>
    <AlertDialogFooter>
      <AlertDialogCancel className='bg-rose-500/50 font-semibold border-none hover:bg-rose-300 transition-all' onClick={() => closeModal()}>
      Cancel</AlertDialogCancel>
      <AlertDialogAction className='bg-cyan-500/50 border-none font-semibold text-gray-700 hover:bg-cyan-400 transition-all' 
       onClick={(e) => validationPassKey(e)}>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
  )}

export default PassKey
