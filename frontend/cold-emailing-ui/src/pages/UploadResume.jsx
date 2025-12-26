import { useState } from "react";
import ResumeUpload from "../components/ResumeUpload";



export default function UploadResumePage() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    
    <div className="flex flex-col items-center w-full">
 
      <ResumeUpload />
   
    </div>
  );
}
