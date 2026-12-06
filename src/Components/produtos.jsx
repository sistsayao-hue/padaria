
import "./Produtos.css";

import sonho from "../imagem/sonho.webp";
import pao from "../imagem/pao.webp";
import bolo from "../imagem/bolo.webp";
import croissant from "../imagem/croissant.jpg";

function Produtos({ adicionarCarrinho }) {

    return (

        <section className="secao-produtos">

            <h1 className="titulo-produtos">
                Nossos produtos
            </h1>

            <h2 className="subtitulo-produtos">
                Escolha e leve
            </h2>

            {/* SEÇÃO PÃES */}

            <h2 id="pao" className="titulo-categoria">
                Nossos Pães
            </h2>

            <div className="produtos">

                <div className="produto">

                    <div className="molde">
                        <img src={pao} alt="Pão francês" />
                    </div>

                    <div className="info">
                        <h2>Pão francês</h2>
                        <p>Crocante por fora e macio por dentro.</p>
                        <span className="preco">R$ 2,00</span>

                        <button onClick={() => adicionarCarrinho({
                            nome: "Pão francês",
                            preco: 2.00
                        })}>
                            Adicionar ao carrinho
                        </button>
                    </div>

                </div>

            </div>


            {/* SEÇÃO BOLOS E DOCES */}

            <h2 id="bolos" className="titulo-categoria">
                Nossos Bolos e Doces
            </h2>

            <div className="produtos">

                <div className="produto">

                    <div className="molde">
                        <img src={bolo} alt="Bolo de chocolate" />
                    </div>

                    <div className="info">
                        <h2>Bolo de chocolate</h2>
                        <p>Uma delícia para acompanhar seu café.</p>
                        <span className="preco">R$ 12,00</span>

                        <button onClick={() => adicionarCarrinho({
                            nome: "Bolo de chocolate",
                            preco: 12.00
                        })}>
                            Adicionar ao carrinho
                        </button>
                    </div>

                </div>

                <div className="produto">

                    <div className="molde">
                        <img src={sonho} alt="Sonho recheado" />
                    </div>

                    <div className="info">
                        <h2>Sonho de creme</h2>
                        <p>Recheio cremoso e massa fofinha.</p>
                        <span className="preco">R$ 8,00</span>

                        <button onClick={() => adicionarCarrinho({
                            nome: "Sonho de creme",
                            preco: 8.00
                        })}>
                            Adicionar ao carrinho
                        </button>
                    </div>

                </div>

            </div>


            {/* SEÇÃO FOLHADOS */}

            <h2 id="folhados" className="titulo-categoria">
                Nossos Folhados
            </h2>

            <div className="produtos">

                <div className="produto">

                    <div className="molde">
                        <img src={croissant} alt="Croissant" />
                    </div>

                    <div className="info">
                        <h2>Croissant</h2>
                        <p>Folhado, leve e amanteigado.</p>
                        <span className="preco">R$ 7,00</span>

                        <button onClick={() => adicionarCarrinho({
                            nome: "Croissant",
                            preco: 7.00
                        })}>
                            Adicionar ao carrinho
                        </button>
                    </div>

                </div>

            </div>

        </section>

    );

}

export default Produtos;
