
import { useNavigate } from "react-router-dom";
import "./Carrinho.css";

function Carrinho({ carrinho }) {
    const navigate = useNavigate();

    const total = carrinho.reduce((soma, produto) => {
        return soma + produto.preco;
    }, 0);

    return (
        <div className="carrinho-page">
            <h1>Meu Carrinho 🛒</h1>
            <p>Confira seus produtos</p>

            <div className="lista-carrinho">
                {carrinho.map((produto, index) => (
                    <div className="item-carrinho" key={index}>
                        <div>
                            <h3>{produto.nome}</h3>
                            <p>R$ {produto.preco.toFixed(2)}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="resumo">
                <h2>Resumo da compra</h2>

                <p>Produtos: {carrinho.length}</p>

                <h2>Total: R$ {total.toFixed(2)}</h2>

                <button
                    className="finalizar"
                    onClick={() => navigate("/checkout")}
                    disabled={carrinho.length === 0}
                >
                    Finalizar compra
                </button>
            </div>
        </div>
    );
}

export default Carrinho;
