import type { ProcessedFormData, RawFormData } from "~/lib/types"
import { processedInternData } from "~/lib/dataProcessing"
  

const SHEET_URL= "https://opensheet.elk.sh/1C-nymyvE9l_GuEIucyzw_fB6GAqJPEv_RabJVlPC85E/internship_directory"

export const fetchFormData = async(): Promise<ProcessedFormData[]> => {
try{
  const response = await fetch(SHEET_URL);
  
  if(!response.ok){
    throw new Error(`Failed to fetch data: ${response.status} ${response.statusText}`)
  }

  const data: RawFormData[] = await response.json()
  if(!Array.isArray(data)){
    throw new Error('Expected array of form data, got: ' + typeof data);
  }
  const processedInternships =  processedInternData(data);

  return processedInternships;
} catch (error) {
  console.error('Error fetching form data.', error)
  throw error;
}
} 