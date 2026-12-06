
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Produtos from "./Components/produtos";
import Carrinho from "./Components/carrinho";
import Login from "./Components/Login";
import Checkout from "./Components/Checkout";
import Pagamento from "./Components/Pagamento";
import Footer from "./Components/Footer";

function App() {

    const [carrinho, setCarrinho] = useState([]);

    function adicionarCarrinho(produto) {
        setCarrinho((anterior) => [
            ...anterior,
            produto
        ]);
    }

    return (
        <BrowserRouter>

            <Header carrinho={carrinho} />

            <Routes>

                {/* Página inicial */}
                <Route
                    path="/"
                    element={
                        <>
                            <Hero />
                            <Produtos
                                adicionarCarrinho={adicionarCarrinho}
                            />
                        </>
                    }
                />

                {/* Carrinho */}
                <Route
                    path="/carrinho"
                    element={
                        <Carrinho carrinho={carrinho} />
                    }
                />

                {/* Login */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* Checkout */}
                <Route
                    path="/checkout"
                    element={
                        <Checkout carrinho={carrinho} />
                    }
                />

                {/* Pagamento */}
                <Route
                    path="/pagamento"
                    element={
                        <Pagamento carrinho={carrinho} />
                    }
                />

            </Routes>

            {/* Rodapé */}
            <Footer />

        </BrowserRouter>
    );
}

export default App;
