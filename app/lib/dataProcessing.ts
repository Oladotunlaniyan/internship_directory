import type { RawFormData, ProcessedFormData } from "./types";


// Processes raw internship form data from Google Sheets

export const processedInternData = (data:RawFormData []) : ProcessedFormData[] => {
   return data.map ((internship, index) => {

    const id = internship["Your full Name"]
    .toLowerCase()
    .replace(/-+/g,'-' )
    || `internship-${index}`;

    return{
        id: id,
        email: internship["Email address"] || "",
        fullName: internship["Your full Name"] || "",
        phoneNumber: internship["Your number"] || "",
        role: internship["What role did you intern in ?"] || "",
        otherRoles: internship["What other roles were available for interns"] || "",
        companyName: internship["Name of the establishment"] || "",
        companyAddress: internship["Address of the establishment"] || "",
        location: internship["state, city"] || "",
        website: internship["website of company"] || "",
        hasCompensation: internship["Compensation"] || "",
        compensationAmount: internship["How much was the compensation ? if any, kindly include other perks if there are any"] || "",
        supervisorInfo: internship["Name and number of your direct supervisor(s)"] || "",
        comments: internship["Any comments for juniors either in relation to the establishment or to the students ? "] || ""
    }
   } 
)}