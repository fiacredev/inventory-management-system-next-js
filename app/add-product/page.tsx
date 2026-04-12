import { createProduct } from "@/actions/product";
import Sidebar from "@/components/sidebar";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";

export default async function addProductPage(){
    const user = await getCurrentUser();
    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar currentPath="/add-product" />
            <main className="ml-64 p-8">
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900">
                            Add Product
                        </h1>
                        <p className="text-sm text-gray-500">
                            Manage Your Products and track inventory levels
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-2xl">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <form action={createProduct} className="space-x-6">
                        <div className="pb-6">
                            <label 
                            htmlFor="name"
                            className="block text-sm font-medium text-gray-700 mb-2"
                            >Product Name <span className="text-red-400">*</span>
                            </label>
                            <input type="text" id="name" name="name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent "
                            placeholder="Enter Product Name" />
                        </div> 


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="pb-6">
                                <label 
                                htmlFor="number"
                                className="block text-sm font-medium text-gray-700 mb-2"
                                >Product price <span className="text-red-400">*</span>
                                </label>
                                <input type="number" id="price" name="price" step="0.1" min="0" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent "
                                placeholder="Enter Product Name" />
                           </div> 
                           <div>
                                <label 
                                htmlFor="quanity"
                                className="block text-sm font-medium text-gray-700 mb-2"
                                >Quantity <span className="text-red-400">*</span>
                                </label>
                                <input type="number" id="quanity" name="quanity" min="0" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent "
                                placeholder="0" />
                           </div> 
                        </div>

                        <div className="pb-6">
                            <label 
                            htmlFor="sku"
                            className="block text-sm font-medium text-gray-700 mb-2"
                            >SKU(optional) <span className="text-red-400">*</span>
                            </label>
                            <input type="text" id="sku" name="sku" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent "
                            placeholder="Enter SKU" />
                        </div> 

                        <div className="pb-6">
                            <label 
                            htmlFor="lowStockAt"
                            className="block text-sm font-medium text-gray-700 mb-2"
                            >LowStockAt <span className="text-red-400">*</span>
                            </label>
                            <input type="number" id="lowStockAt" name="lowStockAt" min="0" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                            placeholder="Enter low stock threshold" />
                        </div> 
                        
                        <div className="flex gap-5">
                            <button 
                            type="submit" 
                            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                                Add Product
                            </button>

                            <Link href="/inventory" className="px-6 py-3 bg-gray-200 text-gray rounded-lg hover:bg-purple-300">
                              cancel
                            </Link>

                        </div>
                    </form>
                </div>
            </div>
        </main>
        </div>
    );
}