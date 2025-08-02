"use client"

import { ColumnDef } from "@tanstack/react-table"
// import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/utils";
// import { MoreHorizontal } from "lucide-react"
import { Appointment } from "@/types/appwrite.types";
import StatusBadge from "../StatusBadge";
import { Doctors } from "@/constantes";
import Image from "next/image"
import AppointmentModel from "../AppointmentModel";


export const columns: ColumnDef<Appointment>[] = [
  // ...
 
  // ...
  {
    header: 'No.',
    cell: ({row}) => <p className='text-14-medium'>{row.index + 1}</p>
  },
  {
    accessorKey: "patient",
    header: "Patient",
    // This is the cell that will be rendered for each row in the table.
    cell: ({row}) => <p className="text-14-medium">{row.original.patient?.name}</p>
       
  },
    {
        accessorKey: "address",
        header: "Address",
        cell: ({row}) => <p className="text-14-medium">{row.original.patient?.address}</p>
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({row}) =>(
           <div>
            <StatusBadge status={row.original.status} />
           </div>
        ) 
            
    },
    {
        accessorKey: "schedule",
        header: "Appointments",
        cell: ({row}) => (
            <p className="text-14-regular min-w-[100px]">
                {formatDateTime(row.original.schedule).dateTime}
            </p>
        )
    },

    {
        accessorKey: "primaryPhysician",
        header: () => "Doctors",
        cell: ({row}) => {
            const doctor = Doctors.find((doc) =>doc.name === row.original.primaryPhysician)
            
            return (
                <div className="flex items-center gap-3">
                    <Image src={doctor?.image} alt={doctor?.name} width={100} height={100} className="size-8" />
                    <p className="whitespace-nowrap "> Dr. {doctor?.name}</p>
                </div>
            )
        }
    },

   {
    id: "actions",
    header: () => <p className="pl-4 ">Actions</p>,
    cell: ({row : {original: data}}) => (
      <section className="flex gap-2">
        {data.status !== 'scheduled' && (
          <AppointmentModel 
            type="schedule" 
            patientId={data.patient.$id}
            userId={data.userId}
            appointment={data}
          />
        )}
        {data.status !== 'cancelled' && (
          <AppointmentModel 
            type="cancel" 
            patientId={data.patient.$id}
            userId={data.userId}
            appointment={data}
          />
        )}
      </section>
    )

    }
]

