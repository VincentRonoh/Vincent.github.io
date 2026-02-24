import emailjs from "emailjs-com";

export interface FormData {
  name: string;
  email: string;
  message: string;
  [key: string]: string; 
}

export const sendEmail = async (formData: FormData) => {
  try {
    const result = await emailjs.send(
      "service_c5qkiu6",
      "template_oky5k91",
      formData,
      "0mtzMalGHprXXzcol"
    );
    return { success: true, result };
  } catch (error) {
    return { success: false, error };
  }
};