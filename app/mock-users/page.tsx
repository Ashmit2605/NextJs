import { revalidatePath } from "next/cache";
import {auth, currentUser} from "@clerk/nextjs/server";    


type MockUser = {
    id: number,
    name: string,
}

export default async function MockUsers() {
    const authObj = await auth();
    const userObj = await currentUser();

    console.log("Auth Object:", authObj);   
    console.log("Current User Object:", userObj);
    
    const res = await fetch("https://697f8f6cd1548030ab666350.mockapi.io/users");
    const users = await res.json();
    
    async function addUser(formData: FormData) {
        "use server";
        const name = formData.get("name");
        const res = await fetch("https://697f8f6cd1548030ab666350.mockapi.io/users", {              
            method: "POST",
            headers: {
                "Content-Type": "application/json",
    
            },
            body: JSON.stringify({ name }),     
        }
    );
    const newUser = await res.json(); 
    revalidatePath("/mock-users");    
    console.log("New user added:", newUser);        
    }
    return (
        <div className="py-18">
            <form action={addUser}  className="mb-4">
                <input type="text" name="name" required className="bg-white text-black border p-2 mr-2" />
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Add User</button>
            </form>
            <div className="grid grid-cols-4 gap-4 py-10">
                {users.map((user: MockUser) => (
                    <div key={user.id} className="p-4 bg-white shadow-md rounded-lg text-gray-700">
                        {user.name}
                    </div>
                ))}
            </div>
        </div>
    );
}   