import Router from "./routes/Router";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Router />
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App
