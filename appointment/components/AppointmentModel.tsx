"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react"
import { Button } from "./ui/button"
import { Appointment } from "@/types/appwrite.types"
import AppointmentForm from "./forms/AppointmentForm"

const AppointmentModel = ({type, patientId, userId, appointment}: {
  type: 'schedule' | 'cancel' | 'create',  // Added 'create' type
  patientId: string,
  userId: string,
  appointment?: Appointment
}) => {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant='ghost' 
          className={`capitalize hover:scale-105 transition-transform duration-200 ${
            type === "schedule" 
              ? "text-amber-600 hover:bg-amber-50" 
              : "text-rose-600 hover:bg-rose-50"
          }`}
        >
          {type}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-[600px] lg:max-w-[800px] xl:max-w-[1000px] p-6 bg-white rounded-xl shadow-lg">
        <DialogHeader className="mb-6 space-y-4">
          <DialogTitle className="text-2xl font-bold capitalize bg-gradient-to-r from-sky-600 to-sky-400 bg-clip-text text-transparent">
            {type} appointment
          </DialogTitle>
          <DialogDescription className="text-gray-600 text-base">
            Please fill in the following form to {type} the appointment.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          <AppointmentForm 
            userId={userId} 
            type={type}
            patientId={patientId} 
            appointment={appointment} 
            setOpen={setOpen}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default AppointmentModel
