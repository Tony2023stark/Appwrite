'use server'

import { ID,  Query,  } from "node-appwrite"
import {InputFile} from "node-appwrite"
import { users, databases, storage, PATIENT_COLLECTION_ID, PROJECT_ID, 
    ENDPOINT, DATABASE_ID, BUCKET_ID } from "../appwite.config";
import { parseStringify } from "../utils";





export const createUser = async (user: CreateUserParams) =>{
    try{

            const newUser = await users.create(
            ID.unique(), 
            user.email, 
            user.phone,
            undefined,
             user.name
            )
            console.log(newUser);
    }catch(error:any){
        if(error && error?.code === 409){
            const documents = await users.list([
                Query.equal('email', [user.email])
            ])
            return documents?.users[0];
        }
    }
}


export const getUser = async (userId: string)=>{
    try{
        const user = await users.get(userId);
        return parseStringify(user);
    }catch(error){
        console.log(error)
    }
}

export const getPatient = async (userId: string)=>{
    try{
        const patients = await databases.listDocuments(
            DATABASE_ID!,
            PATIENT_COLLECTION_ID!,
            [Query.equal('userId', userId)]

        )
        return parseStringify(patients.documents[0]);
    }catch(error){
        console.log(error)
    }
}


export const registerPatient = async ({identificationDocument, ...patient}: RegisterUserParams) => {
    if (!DATABASE_ID || !PATIENT_COLLECTION_ID || !BUCKET_ID) {
        throw new Error('Required configuration is missing');
    }

    try {
        let file;
        if (identificationDocument) {
            try {
                const blob = identificationDocument.get('blobFile') as Blob;
                const arrayBuffer = await blob.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);
                const fileName = identificationDocument.get('fileName') as string;
                
                if (!fileName) {
                    throw new Error('File name is required');
                }

                const inputFile = InputFile.fromBuffer(buffer, fileName);
                file = await storage.createFile(BUCKET_ID, ID.unique(), inputFile);
            } catch (fileError) {
                console.error('Error uploading file:', fileError);
                throw new Error('Failed to upload identification document');
            }
        }

        const documentData = {
            identificationDocumentId: file?.$id || null,
            identificationDocumentUrl: file ? 
                `${ENDPOINT}/storage/buckets/${BUCKET_ID}/files/${file.$id}/view?project=${PROJECT_ID}` : 
                null,
            ...patient,
            createdAt: new Date().toISOString(),
        };

        const newPatient = await databases.createDocument(
            DATABASE_ID,
            PATIENT_COLLECTION_ID,
            ID.unique(),
            documentData
        );

        return parseStringify(newPatient);
    } catch (error) {
        console.error('Error in registerPatient:', error);
        throw error; // Re-throw to handle in the client
    }
}