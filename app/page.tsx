
import { getServerSession } from "next-auth";

import { json } from "stream/consumers";
import Navbar from "../components/Navbar";

import GoogleMap from "../components/GoogleMaps";

export default async function Home() {
   const session = await getServerSession();


  return (

    
   <div>
     <Navbar session={session}/>
     <GoogleMap/>
   </div>

  );
}




