import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { getAppointment } from '@/lib/actions/appointment';
import { Doctors } from '@/constantes';
import { formatDateTime } from "@/lib/utils";
import { SuccessConfetti } from '@/components/SuccessConfetti';


const Success = async ({ params: { userId }, searchParams }: SearchParamProps) => {
  const appointmentId = (searchParams?.appointmentId as string) || '';
  const appointment = await getAppointment(appointmentId);
  
  if (!appointment) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-lg text-red-500">Appointment not found</p>
      </div>
    );
  }

  const doctor = Doctors.find((doc) => doc.name === appointment.primaryPhysician);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-cyan-50">
      <div className="mx-auto max-w-4xl px-4 py-8">
      <SuccessConfetti />
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <Link href="/" className="transition-transform hover:scale-105 flex items-center space-x-2 text-gray-800">
            <Image
              src="/assets/icons/logo-icon.svg"
              alt="Maria Care Logo"
              width={80}
              height={80}
              className="h-12 w-auto"
            />
            <p>Maria-care</p>
          </Link>
          <Image
            src="/assets/icons/check-circle.svg"
            alt="Success"
            width={40}
            height={40}
            className="h-10 w-10"
          />
        </div>

        {/* Success Message */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-800">
            Appointment Submitted!
          </h1>
          <p className="text-lg text-gray-600">
            Congratulation, Your appointment request has been successfully submitted. 
             We will send you a confirmation message shortly.
          </p>
        </div>

        {/* Appointment Details Card */}
        <div className="mb-8 rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="mb-6 text-xl font-semibold text-gray-800">
            Appointment Details
          </h2>
          
          {/* Doctor Info */}
          <div className="mb-6 flex items-center gap-4">
            {doctor?.image && (
              <div className="overflow-hidden rounded-full">
                <Image
                  src={doctor.image}
                  alt={`Dr. ${doctor.name}`}
                  width={64}
                  height={64}
                  className="h-30 w-30 object-cover"
                />
              </div>
            )}
            <div>
              <p className="text-lg font-bold text-gray-800">
                Dr. {doctor?.name || 'Not Assigned'}
              </p>
              <section className="flex gap-x-3">
              <p className="text-sm md:text-base pt-2 text-gray-500">{doctor?.profession}</p>
              <p className="text-sm md:text-base pt-2 text-gray-500">{doctor?.contact}</p>
              </section>
            </div>
          </div>

          {/* Date & Time */}
          <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
            <Image
              src="/assets/icons/calendar.svg"
              alt="Calendar"
              width={24}
              height={24}
              className="h-6 w-6"
            />
            <p className="text-gray-700">
              {formatDateTime(appointment.schedule).dateTime}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center gap-4">
          <Button
            variant="outline"
            className="w-full max-w-sm bg-cyan-500 text-white hover:bg-cyan-600"
            asChild
          >
            <Link href={`/patients/${userId}/new-appointment`}>
              Schedule Another Appointment
            </Link>
          </Button>
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Maria-care. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Success
