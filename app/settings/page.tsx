import Sidebar from "@/components/sidebar"
import { getCurrentUser } from "@/lib/auth";
import { AccountSettings } from "@stackframe/stack";

export default async function SettingsPage(){
    return(
        <>
           <div className="min-h-screen bg-gray-50">
                       <Sidebar currentPath="/settings" />
                       <main className="ml-64 p-8">
                       <div className="mb-8">
                           <div className="flex items-center justify-between">
                               <div>
                                   <h1 className="text-2xl font-semibold text-gray-900">
                                       Settings
                                   </h1>
                                   <p className="text-sm text-gray-500">
                                       Manage Your account settings and prefrences
                                   </p>
                               </div>
                           </div>
                       </div>

                       <div className="max-w-6xl">
                          <div className="bg-white rounded-lg border border-gray-200 p-6 ">
                            <AccountSettings /> 
                          </div>
                       </div>
                       
                       </main>
            </div>
        </>
    )
}