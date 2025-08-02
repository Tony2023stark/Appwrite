import * as sdk from 'node-appwrite'


export const PROJECT_ID='687beb1c00305b35a68c'
export const API_KEY= 'standard_b1edb954cdf7d4d18c1251d8e5c3e545f59be9be2905769c1787cd8726339e4c1176142ed870c3b216bdaa0c6a6c47ba61c014514a65203241b2c69cbedd871115f3fa3eefd09f23fbbd9143a9e3628331e86b196a3644d8db43950d959d9000cd80d995a79ea47c21c2f4d21867c24a83c3a34c988494699cd15fe7eb957ba6'
export const DATABASE_ID='687beca9000d9f6e5345'
export const APPOINTMENT_COLLECTION_ID='688a7bc7003a0df5ef4a'
export const DOCTOR_COLLECTION_ID='687beecc00239dc412a5'
export const PATIENT_COLLECTION_ID='687bee9f001db405283e'
export const BUCKET_ID='687bf503003a46704f33'
export const ENDPOINT= 'https://fra.cloud.appwrite.io/v1'

// export const {PROJECT_ID, API_KEY, DATABASE_ID, PATIENT_COLLECTION_ID, DOCTOR_COLLECTION_ID, 
//     APPOINTMENT_COLLECTION_ID, NEXT_PUBLIC_ID: BUCKET_ID, NEXT_PUBLIC_ENDPOINT:ENDPOINT} = process.env;


const client = new sdk.Client();
client
.setEndpoint(ENDPOINT!)
.setProject(PROJECT_ID!)
.setKey(API_KEY!)

export const databases = new sdk.Databases(client);
export const storage = new sdk.Storage(client);
export const messaging = new sdk.Messaging(client);
export const users = new sdk.Users(client);
