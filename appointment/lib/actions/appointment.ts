    'use server';

import { ID, Query } from "node-appwrite";
import { APPOINTMENT_COLLECTION_ID, DATABASE_ID, databases, messaging } from "../appwite.config"
import { parseStringify } from "../utils";
import { Appointment } from "@/types/appwrite.types";
import { revalidatePath } from "next/cache";
import { Doctors } from "@/constantes";



    export const createAppointment = async (appointment: CreateAppointmentParams) => {

            try{
                const newAppointment = await databases.createDocument(
                    DATABASE_ID!,
                    APPOINTMENT_COLLECTION_ID!,
                ID.unique(),       
                   appointment
                
                )
                if(!newAppointment) {
                    throw new Error("Failed to create appointment");
                }
                return parseStringify(newAppointment);
                ;}catch (error) {
                    console.error( error);
        }
        }


    export const getAppointment = async (appointmentId: string) => {

            try{
                    const appointment = await databases.getDocument(
                        DATABASE_ID!,
                        APPOINTMENT_COLLECTION_ID!,
                        appointmentId,
                    )
                    if(!appointment){
                        throw new Error('Fetching appointmentId and patientId failed')
                    }

                    return parseStringify(appointment)
            }catch(error){
                console.log(error)
            }
        }



    export const getRecentAppointmentList = async () => {
            try {
            const appointments = await databases.listDocuments(
                DATABASE_ID!,
                APPOINTMENT_COLLECTION_ID!,
                [Query.orderDesc("$createdAt")]
             );
            const initialCounts = {
                scheduledCount: 0,
                pendingCount: 0,
                cancelledCount: 0,
            };

            const counts = (appointments.documents as Appointment[]).reduce(
                (acc, appointment) => {
                switch (appointment.status) {
                    case "scheduled":
                    acc.scheduledCount++;
                    break;
                    case "pending":
                    acc.pendingCount++;
                    break;
                    case "cancelled":
                    acc.cancelledCount++;
                    break;
                }
                return acc;
        },
                initialCounts
            );

            const data = {
                totalCount: appointments.total,
                ...counts,
                documents: appointments.documents,
            };

    return parseStringify(data);
  } catch (error) {
    console.error(
      "An error occurred while retrieving the recent appointments:",
      error
    );
  }
};


//Here we're trying to update the cuurent appointment in the admin dashboard
export const updateAppointment = async({appointmentId, userId, appointment, type}: UpdateAppointmentParams) =>{

    try {
        const updatedAppointment = await databases.updateDocument(
            DATABASE_ID!, 
            APPOINTMENT_COLLECTION_ID!, 
            appointmentId,
            appointment
        )
        if(!updatedAppointment){
            throw new Error('Appointment not found')
        }

        // Revalidate the admin page to refresh the data
        revalidatePath('/admin');

        // Cast the document to Appointment type
        const typedAppointment = updatedAppointment as unknown as Appointment;
        
        // Fetch patient details to get the name
        const patientDetails = await databases.getDocument(
            DATABASE_ID!,
            typedAppointment.patient.$collectionId,
            typedAppointment.patient.$id
        );

        // Cast the patient details to include name property
        const typedPatient = patientDetails as unknown as { name: string };

        // Find doctor details from the Doctors constant
        const doctorDetails = Doctors.find(doc => doc.name === typedAppointment.primaryPhysician);

        // Send SMS notification based on the type
        if(type === 'cancel') {
            await sendSMS(userId, `Hi ${typedPatient.name}, this is Maria-Care. Your appointment with Dr. ${typedAppointment.primaryPhysician} 
                (${doctorDetails?.profession}) has been cancelled. Reason: ${typedAppointment.cancellationReason}`);
        } else if (type === 'schedule') {
            await sendSMS(userId, `Hi ${typedPatient.name}, this is Maria-Care. Your appointment with Dr. ${typedAppointment.primaryPhysician} 
                (${doctorDetails?.profession}) has been scheduled for ${new Date(typedAppointment.schedule).toLocaleString()}.`);
        }
       
        return parseStringify(updatedAppointment)

    } catch (error) {
        console.log(error)
    }
}


export const sendSMS = async(userId:string, content: string) => {
    try {
         const message = await messaging.createSms(
            ID.unique(),
            content,
            [],
            [userId],
         )

        if (!message) {
            throw new Error("Failed to send SMS");
        }
        return parseStringify(message);
    } catch (error) {
        console.error("Failed to send SMS:", error);
        
    }
}