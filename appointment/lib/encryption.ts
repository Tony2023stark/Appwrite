import CryptoJS from 'crypto-js';

const ENCRYPTION_KEY = 'your-encryption-key-here'; // Replace with your actual encryption key

export const encryptData = (data: string, expirationHours: number = 24) => {
  const now = new Date();
  const expirationTime = new Date(now.getTime() + expirationHours * 60 * 60 * 1000);
  
  const dataWithExpiry = {
    data,
    expiryTime: expirationTime.getTime()
  };
  
  const encrypted = CryptoJS.AES.encrypt(
    JSON.stringify(dataWithExpiry),
    ENCRYPTION_KEY
  ).toString();
  
  return encrypted;
};

export const decryptData = (encryptedData: string): { data: string | null; expired: boolean } => {
  try {
    const decrypted = CryptoJS.AES.decrypt(encryptedData, ENCRYPTION_KEY);
    const decryptedData = JSON.parse(decrypted.toString(CryptoJS.enc.Utf8));
    
    const now = new Date().getTime();
    if (now > decryptedData.expiryTime) {
      return { data: null, expired: true };
    }
    
    return { data: decryptedData.data, expired: false };
  } catch (error) {
    return { data: null, expired: true };
  }
};
