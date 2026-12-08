import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import Landing from "./pages/landing";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import OrderStatus from "./pages/OrderStatus";
import KDS from "./pages/KDS";

/** Halaman pelanggan: lebar dibatasi seperti layar HP */
function MobileLayout() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-md bg-arko-cream text-gray-900">
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MobileLayout />}>
          {/* Tujuan QR meja: /?meja=07 */}
          <Route path="/" element={<Landing />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/status" element={<OrderStatus />} />
        </Route>

        {/* Layar dapur: layout tablet penuh, tanpa pembatas lebar */}
        <Route path="/kds" element={<KDS />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}