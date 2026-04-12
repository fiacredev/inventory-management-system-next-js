import Sidebar from "@/components/sidebar";
import { getCurrentUser } from "@/lib/auth"
import { deleteProduct } from "@/actions/product";
import {prisma} from "@/lib/prisma";
import Pagination from "@/components/pagination";

export default async function InventoryPage({searchParams,}:{
    searchParams: Promise<{q?: string; page?: string }>;
}) {

    const user = await getCurrentUser();
    const userId = user.id;
    const params = await searchParams;
    const q = (params.q ?? "").trim();  
    const page = Math.max( 1, Number(params.page ?? 1)); 
    const pageSize = 5;

    const where = {
        userId,
        ...(q ? {name: {contains: q, mode:"insensitive" as const  } } : {}),
    };

    const [totalCount,items] = await Promise.all([
        prisma.product.count({where}),
        prisma.product.findMany({
            where,
            orderBy: {createdAt:"desc"},
            skip: (page - 1) * pageSize,
            take: pageSize,
        }),
    ]);

    
    const totalPages = Math.max(1, Math.ceil(totalCount/pageSize));
    

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar currentPath="/inventory"/>
            <main className="ml-64 p-8">
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900">
                            Inventory
                        </h1>
                        <p className="text-sm text-gray-500">
                            Manage Your Products and track inventory levels
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                {/* seacrh */}

                <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <form className="flex gap-2" action="/inventory" method="GET">
                       <input 
                         name = "q"
                         placeholder="search products..."
                         className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                       />
                       <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hoover:bg-purple">Search</button>
                    </form>
                </div>
                {/* Products table */}
                <div className="bg-white rounded-lg border border-gray-200 over-flow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">SKU</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">quanity</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">lowStockAt</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {
                                items.map((product,key)=>(
                                    <tr key={key} className="hoover:bg-gray-50">
                                        <td className="px-6 py-3 text-sm font-sm text-gray-500">{product.name}</td>
                                        <td className="px-6 py-3 text-sm font-sm text-gray-500">{product.sku || "_"}</td>
                                        <td className="px-6 py-3 text-sm font-sm text-gray-500">${Number(product.price).toFixed(2)}</td>
                                        <td className="px-6 py-3 text-sm font-sm text-gray-500">{product.quanity}</td>
                                        <td className="px-6 py-3 text-sm font-sm text-gray-500">{product.lowStockAt || "-"}</td>
                                        <td className="px-6 py-3 text-sm font-sm text-gray-500">
                                            <form action={async(formData:FormData)=>{
                                                "use server"
                                                await deleteProduct(formData);
                                            }}>
                                                <input type="hidden" name="id" value={product.id} />
                                                <button className="text-red-600 hover:text-red-900">
                                                    Delete
                                                </button>
                                            </form>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>

                {/* pagination */}

                {totalPages > 1 && (
                    <div className="bg-white rounded-lg border border-gray-200 p-6">
                        <Pagination 
                        currentPage={page} 
                        totalPages={totalPages}
                        baseUrl="/inventory" 
                        searchParams={{
                            q,
                            pageSize: String(pageSize)
                        }}
                    />
                    </div>
                )}

            </div>
        </main>
        </div>
    );
}