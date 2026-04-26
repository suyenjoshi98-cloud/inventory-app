// const topSelling = [
//   {
//     name: "Wireless Earphones",
//     price: "$89",
//     units: "1,250 Units",
//     badge: "18%",
//     color: "bg-red-100 text-red-500",
//     img: "/earphone.jpg",
//   },
//   {
//     name: "Gaming Joy Stick",
//     price: "$49",
//     units: "5,420 Units",
//     badge: "32%",
//     color: "bg-red-100 text-red-500",
//     img: "/gaming joystick.jpg",
//   },
//   {
//     name: "Smart Watch Pro",
//     price: "$98",
//     units: "862 Units",
//     badge: "22%",
//     color: "bg-cyan-100 text-cyan-500",
//     img: "/smart watch.jpg",
//   },
//   {
//     name: "USB-C Fast Charger",
//     price: "$35",
//     units: "3,200 Units",
//     badge: "28%",
//     color: "bg-green-100 text-green-500",
//     img: "/usbcable.jpg",
//   },
//   {
//     name: "Portable Bluetooth Speaker",
//     price: "$65",
//     units: "2,890 Units",
//     badge: "25%",
//     color: "bg-yellow-100 text-yellow-500",
//     img: "/portable bluetooth speaker.jpg",
//   },
// ];

// const lowStock = [
//   {
//     name: "Wireless Headphones",
//     id: "#554433",
//     stock: "06",
//     img: "/earphone.jpg",
//   },
//   {
//     name: "USB-C Cable Pack",
//     id: "#887766",
//     stock: "09",
//     img: "/usbcable.jpg",
//   },
//   {
//     name: "Phone Screen Protector",
//     id: "#332211",
//     stock: "03",
//     img: "/screenguard.jpg",
//   },
//   {
//     name: "Portable Charger 20000mAh",
//     id: "#998877",
//     stock: "07",
//     img: "/public/charger.jpg",
//   },
//   {
//     name: "Mechanical Keyboard RGB",
//     id: "#665544",
//     stock: "02",
//     img: "/keyboard.jpg",
//   },
// ];

// const recentSales = [
//   {
//     name: 'MacBook Pro 16"',
//     category: "Computers",
//     price: "$2,499",
//     status: "Completed",
//     statusColor: "bg-green-100 text-green-600",
//     img: "/MacBook Pro 16.jpg",
//   },
//   {
//     name: "AirPods Pro Max",
//     category: "Audio",
//     price: "$549",
//     status: "Processing",
//     statusColor: "bg-orange-100 text-orange-500",
//     img: "/AirPods Pro Max.jpg",
//   },
//   {
//     name: 'iPad Air 11"',
//     category: "Tablets",
//     price: "$799",
//     status: "Completed",
//     statusColor: "bg-green-100 text-green-600",
//     img: "/iPad Air .jpg",
//   },
//   {
//     name: "Apple Watch Ultra",
//     category: "Wearables",
//     price: "$799",
//     status: "Pending",
//     statusColor: "bg-yellow-100 text-yellow-600",
//     img: "/applewatchultra.jpg",
//   },
//   {
//     name: "Magic Keyboard",
//     category: "Accessories",
//     price: "$299",
//     status: "Cancelled",
//     statusColor: "bg-red-100 text-red-500",
//     img: "/magickeyboard.jpg",
//   },
// ];

// export default function DashboardBottom() {
//   return (
//     <div>
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
//         {/* Top Selling Products */}
//         <div className="bg-white rounded-2xl border border-gray-100 p-5">
//           <div className="flex items-center justify-between mb-4">
//             <h2 className="font-bold text-gray-800 text-base">
//               Top Selling Products
//             </h2>
//             <button className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-500 hover:bg-gray-50 transition-colors">
//               📅 Today
//             </button>
//           </div>
//           <div className="space-y-3">
//             {topSelling.map((item) => (
//               <div key={item.name} className="flex items-center gap-3">
//                 <img
//                   src={item.img}
//                   alt={item.name}
//                   onError={(e) => {
//                     e.target.onerror = null;
//                     e.target.src =
//                       "https://placehold.co/40x40/f3f4f6/9ca3af?text=?";
//                   }}
//                   className="w-10 h-10 rounded-xl shrink-0 object-cover bg-gray-100"
//                 />
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold text-gray-800 truncate">
//                     {item.name}
//                   </p>
//                   <p className="text-xs text-gray-400">
//                     {item.price} • {item.units}
//                   </p>
//                 </div>
//                 <span
//                   className={`text-xs font-bold px-2 py-1 rounded-lg shrink-0 ${item.color}`}
//                 >
//                   {item.badge}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Low Stock Products */}
//         <div className="bg-white rounded-2xl border border-gray-100 p-5">
//           <div className="flex items-center justify-between mb-4">
//             <h2 className="font-bold text-gray-800 text-base">
//               Low Stock Products
//             </h2>
//             <span className="text-xs text-[#e8533a] font-semibold cursor-pointer hover:underline">
//               View All
//             </span>
//           </div>
//           <div className="space-y-3">
//             {lowStock.map((item) => (
//               <div key={item.id} className="flex items-center gap-3">
//                 <img
//                   src={item.img}
//                   alt={item.name}
//                   onError={(e) => {
//                     e.target.onerror = null;
//                     e.target.src =
//                       "https://placehold.co/40x40/f3f4f6/9ca3af?text=?";
//                   }}
//                   className="w-10 h-10 rounded-xl shrink-0 object-cover bg-gray-100"
//                 />
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold text-gray-800 truncate">
//                     {item.name}
//                   </p>
//                   <p className="text-xs text-gray-400">ID: {item.id}</p>
//                 </div>
//                 <div className="text-right shrink-0">
//                   <p className="text-base font-bold text-[#e8533a]">
//                     {item.stock}
//                   </p>
//                   <p className="text-[10px] text-gray-400">In Stock</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Recent Sales */}
//         {/* md:col-span-2 xl:col-span-1 makes it full width on tablet, normal on desktop */}
//         <div className="bg-white rounded-2xl border border-gray-100 p-5 md:col-span-2 xl:col-span-1">
//           <div className="flex items-center justify-between mb-4">
//             <h2 className="font-bold text-gray-800 text-base">Recent Sales</h2>
//             <button className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-500 hover:bg-gray-50 transition-colors">
//               📅 Weekly
//             </button>
//           </div>
//           <div className="space-y-3">
//             {recentSales.map((item) => (
//               <div key={item.name} className="flex items-center gap-3">
//                 <img
//                   src={item.img}
//                   alt={item.name}
//                   onError={(e) => {
//                     e.target.onerror = null;
//                     e.target.src =
//                       "https://placehold.co/40x40/f3f4f6/9ca3af?text=?";
//                   }}
//                   className="w-10 h-10 rounded-xl shrink-0 object-cover bg-gray-100"
//                 />
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold text-gray-800 truncate">
//                     {item.name}
//                   </p>
//                   <p className="text-xs text-gray-400">
//                     {item.category} • {item.price}
//                   </p>
//                 </div>
//                 <span
//                   className={`text-xs font-semibold px-2 py-1 rounded-lg shrink-0 ${item.statusColor}`}
//                 >
//                   {item.status}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Footer */}
//       <p className="text-center text-xs text-gray-400 mt-8 mb-2 px-4">
//         Copyright © 2026 InApp Inventory Dashboard. Developed by{" "}
//         <span className="text-[#e8533a] font-semibold">CodesCandy</span> •
//         Distributed by{" "}
//         <span className="text-[#e8533a] font-semibold">ThemeWagon</span>
//       </p>
//     </div>
//   );
// }

import { useEffect, useState } from "react";

export default function DashboardBottom() {
  const [topSelling, setTopSelling] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [recentSales, setRecentSales] = useState([]);

  useEffect(() => {
    // Load products for top selling and low stock
    const products = JSON.parse(localStorage.getItem("products")) || [];

    // Low stock = quantity below 10
    const low = products
      .filter((p) => parseInt(p.stock || 0) < 10)
      .sort((a, b) => parseInt(a.stock) - parseInt(b.stock))
      .slice(0, 5);
    setLowStock(low);

    // Top selling = highest price products (since we don't track units sold yet)
    const top = [...products]
      .sort((a, b) => parseFloat(b.price || 0) - parseFloat(a.price || 0))
      .slice(0, 5);
    setTopSelling(top);

    // Recent sales
    const sales = JSON.parse(localStorage.getItem("sales")) || [];
    const recent = [...sales].reverse().slice(0, 5);
    setRecentSales(recent);
  }, []);

  const getStatusColor = (status) => {
    const s = (status || "").toLowerCase();
    if (s === "completed") return "bg-green-100 text-green-600";
    if (s === "processing") return "bg-orange-100 text-orange-500";
    if (s === "pending") return "bg-yellow-100 text-yellow-600";
    if (s === "cancelled") return "bg-red-100 text-red-500";
    return "bg-gray-100 text-gray-500";
  };

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {/* Top Selling Products */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 text-base">Top Products</h2>
            <span className="text-xs text-gray-400">By Price</span>
          </div>
          {topSelling.length === 0 ? (
            <p className="text-sm text-gray-300 text-center py-8">
              No products yet. Add products first.
            </p>
          ) : (
            <div className="space-y-3">
              {topSelling.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0 text-lg">
                    📦
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      {item.category} • {item.stock} units
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#e8533a] shrink-0">
                    ${parseFloat(item.price || 0).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock Products */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 text-base">
              Low Stock Products
            </h2>
            <span className="text-xs text-[#e8533a] font-semibold">
              Below 10
            </span>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-sm text-gray-300 text-center py-8">
              No low stock products 🎉
            </p>
          ) : (
            <div className="space-y-3">
              {lowStock.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0 text-lg">
                    ⚠️
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      SKU: {item.sku || "—"}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-base font-bold text-[#e8533a]">
                      {String(item.stock).padStart(2, "0")}
                    </p>
                    <p className="text-[10px] text-gray-400">In Stock</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Sales */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 md:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 text-base">Recent Sales</h2>
            <span className="text-xs text-gray-400">Latest 5</span>
          </div>
          {recentSales.length === 0 ? (
            <p className="text-sm text-gray-300 text-center py-8">
              No sales yet. Add sales first.
            </p>
          ) : (
            <div className="space-y-3">
              {recentSales.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center shrink-0 text-lg">
                    🧾
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {item.customer || "Unknown"}
                    </p>
                    <p className="text-xs text-gray-400">
                      {item.invoiceNo} • NRP
                      {parseFloat(item.total || 0).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-lg shrink-0 ${getStatusColor(item.status)}`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-gray-400 mt-8 mb-2 px-4">
        Copyright © 2026 InApp Inventory Dashboard. Developed by{" "}
        <span className="text-[#e8533a] font-semibold">CodesCandy</span> •
        Distributed by{" "}
        <span className="text-[#e8533a] font-semibold">ThemeWagon</span>
      </p>
    </div>
  );
}
