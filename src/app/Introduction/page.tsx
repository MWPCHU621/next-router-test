import Link from "next/link";
import dbConnect from "../../../lib/dbConnect";



export default async function Page() {

    await dbConnect();
    
    

    return (
    <div>
        <h1>Hello, Introduction Page</h1>
        <Link href="/">Back to Home</Link>    
    </div>
    )
}

