
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout({ carrinho }) {
    const [entrega, setEntrega] = useState("entrega");
    const navigate = useNavigate();

    const total = carrinho.reduce((soma, produto) => {
        return soma + produto.preco;
    }, 0);

    function finalizarPedido(e) {
        e.preventDefault();

        navigate("/pagamento", {
            state: {
                entrega
            }
        });
    }

    return (
        <div className="checkout-container">
            <h1>Finalizar compra</h1>

            <p className="checkout-subtitulo">
                Preencha seus dados para concluir seu pedido.
            </p>

            <div className="checkout-layout">

                <form
                    className="checkout-form"
                    onSubmit={finalizarPedido}
                >
                    <h2>Dados pessoais</h2>

                    <label>Nome completo</label>
                    <input
                        type="text"
                        placeholder="Seu nome"
                        required
                    />

                    <label>E-mail</label>
                    <input
                        type="email"
                        placeholder="Seu e-mail"
                        required
                    />

                    <label>Telefone</label>
                    <input
                        type="tel"
                        placeholder="(11) 99999-9999"
                        required
                    />

                    <h2>Entrega</h2>

                    <div className="opcoes-entrega">

                        <label>
                            <input
                                type="radio"
                                value="entrega"
                                checked={entrega === "entrega"}
                                onChange={(e) => setEntrega(e.target.value)}
                            />
                            Entrega em casa
                        </label>

                        <label>
                            <input
                                type="radio"
                                value="retirada"
                                checked={entrega === "retirada"}
                                onChange={(e) => setEntrega(e.target.value)}
                            />
                            Retirar na loja
                        </label>

                    </div>

                    {entrega === "entrega" && (
                        <>
                            <label>CEP</label>
                            <input
                                type="text"
                                placeholder="00000-000"
                                required
                            />

                            <label>Endereço</label>
                            <input
                                type="text"
                                placeholder="Rua ou avenida"
                                required
                            />

                            <label>Número</label>
                            <input
                                type="text"
                                placeholder="Número"
                                required
                            />

                            <label>Bairro</label>
                            <input
                                type="text"
                                placeholder="Seu bairro"
                                required
                            />

                            <label>Complemento</label>
                            <input
                                type="text"
                                placeholder="Apartamento, bloco etc."
                            />
                        </>
                    )}

                    <button
                        type="submit"
                        className="checkout-botao"
                        disabled={carrinho.length === 0}
                    >
                        Continuar para pagamento
                    </button>

                </form>

                <div className="checkout-resumo">

                    <h2>Resumo do pedido</h2>

                    <p>Produtos: {carrinho.length}</p>

                    {carrinho.map((produto, index) => (
                        <div className="resumo-produto" key={index}>
                            <span>{produto.nome}</span>

                            <strong>
                                R$ {produto.preco.toFixed(2)}
                            </strong>
                        </div>
                    ))}

                    <h3>
                        Total: R$ {total.toFixed(2)}
                    </h3>

                    <Link to="/carrinho" className="editar-carrinho">
                        ← Voltar ao carrinho
                    </Link>

                </div>

            </div>
        </div>
    );
}

export default Checkout;
