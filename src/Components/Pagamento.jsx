

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Pagamento.css";

function Pagamento({ carrinho }) {

    const [formaPagamento, setFormaPagamento] = useState("pix");

    const location = useLocation();

    const entrega = location.state?.entrega || "entrega";

    const total = carrinho.reduce((soma, produto) => {
        return soma + produto.preco;
    }, 0);

    function confirmarPedido(e) {
        e.preventDefault();

        alert("Pedido confirmado! Obrigado pela compra.");
    }

    return (

        <div className="pagamento-container">

            <h1>Forma de pagamento</h1>

            <p className="pagamento-subtitulo">
                Escolha como deseja pagar seu pedido.
            </p>

            <div className="pagamento-layout">

                <form
                    className="pagamento-form"
                    onSubmit={confirmarPedido}
                >

                    <h2>Escolha o pagamento</h2>

                    <div className="opcoes-pagamento">

                        <label>
                            <input
                                type="radio"
                                value="pix"
                                checked={formaPagamento === "pix"}
                                onChange={(e) =>
                                    setFormaPagamento(e.target.value)
                                }
                            />

                            <span>💚 Pix</span>
                        </label>

                        <label>
                            <input
                                type="radio"
                                value="cartao"
                                checked={formaPagamento === "cartao"}
                                onChange={(e) =>
                                    setFormaPagamento(e.target.value)
                                }
                            />

                            <span>💳 Cartão de crédito</span>
                        </label>

                        <label>
                            <input
                                type="radio"
                                value="dinheiro"
                                checked={formaPagamento === "dinheiro"}
                                onChange={(e) =>
                                    setFormaPagamento(e.target.value)
                                }
                            />

                            <span>💵 Dinheiro na entrega</span>
                        </label>

                    </div>

                    {formaPagamento === "pix" && (

                        <div className="detalhe-pagamento">

                            <h3>Pagamento via Pix</h3>

                            <p>
                                Após confirmar o pedido, você receberá
                                as instruções para realizar o pagamento.
                            </p>

                        </div>

                    )}

                    {formaPagamento === "cartao" && (

                        <div className="detalhe-pagamento">

                            <h3>Cartão de crédito</h3>

                            <p>
                                O pagamento com cartão será realizado
                                por uma plataforma segura.
                            </p>

                        </div>

                    )}

                    {formaPagamento === "dinheiro" && (

                        <div className="detalhe-pagamento">

                            <h3>Dinheiro na entrega</h3>

                            <p>
                                Você pagará quando receber seu pedido.
                            </p>

                        </div>

                    )}

                    <button
                        type="submit"
                        className="confirmar-pagamento"
                        disabled={carrinho.length === 0}
                    >
                        Confirmar pedido
                    </button>

                </form>


                <div className="pagamento-resumo">

                    <h2>Resumo da compra</h2>

                    <p>
                        Produtos: {carrinho.length}
                    </p>

                    {carrinho.map((produto, index) => (

                        <div
                            className="pagamento-produto"
                            key={index}
                        >

                            <span>{produto.nome}</span>

                            <strong>
                                R$ {produto.preco.toFixed(2)}
                            </strong>

                        </div>

                    ))}

                    <div className="pagamento-total">

                        Total: R$ {total.toFixed(2)}

                    </div>

                    <p className="tipo-entrega">

                        Entrega:{" "}

                        {entrega === "entrega"
                            ? "Entrega em casa"
                            : "Retirada na loja"}

                    </p>

                    <Link
                        to="/checkout"
                        className="voltar-checkout"
                    >
                        ← Voltar ao checkout
                    </Link>

                </div>

            </div>

        </div>

    );
}

export default Pagamento;
