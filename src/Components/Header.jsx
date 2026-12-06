
import { useState, useEffect } from "react";
import {
    Link,
    useNavigate,
    useLocation
} from "react-router-dom";

import "./Header.css";

function Header({ carrinho = [] }) {

    const [menuAberto, setMenuAberto] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    function abrirMenu() {
        setMenuAberto(!menuAberto);
    }

    function fecharMenu() {
        setMenuAberto(false);
    }

    // Navegação para as seções
    function irParaSecao(id) {
        fecharMenu();

        if (location.pathname !== "/") {
            navigate("/#" + id);
        } else {
            window.history.replaceState(null, "", "/#" + id);

            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }

    // Detecta o hash e realiza a rolagem
    useEffect(() => {
        if (location.pathname === "/" && location.hash) {
            const id = location.hash.substring(1);

            const timer = setTimeout(() => {
                document.getElementById(id)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 150);

            return () => clearTimeout(timer);
        }
    }, [location.pathname, location.hash]);

    return (
        <header>

            <nav>

                <span
                    className="burger"
                    onClick={abrirMenu}
                >
                    ☰
                </span>

                {/* MENU PRINCIPAL */}
                <ul className="navpadaria">

                    <li className="itemnav">
                        <a
                            href="/#bolos"
                            onClick={(e) => {
                                e.preventDefault();
                                irParaSecao("bolos");
                            }}
                        >
                            Doces
                        </a>
                    </li>

                    <li className="itemnav">
                        <a
                            href="/#pao"
                            onClick={(e) => {
                                e.preventDefault();
                                irParaSecao("pao");
                            }}
                        >
                            Pães
                        </a>
                    </li>

                    <li className="itemnav">
                        <a
                            href="/#folhados"
                            onClick={(e) => {
                                e.preventDefault();
                                irParaSecao("folhados");
                            }}
                        >
                            Salgados
                        </a>
                    </li>

                </ul>

                {/* AÇÕES */}
                <div className="acoes">

                    {location.pathname !== "/" && (
                        <button
                            className="voltar"
                            onClick={() => navigate(-1)}
                        >
                            ← Voltar
                        </button>
                    )}

                    <a
                        className="telefone"
                        href="tel:+5511999999999"
                    >
                        ☎
                    </a>

                    <Link
                        to="/carrinho"
                        className="carrinho"
                    >
                        <span className="iconeCarrinho">
                            🛒
                        </span>

                        <span className="contador">
                            {carrinho.length}
                        </span>
                    </Link>

                    <Link
                        to="/login"
                        className="login"
                    >
                        👤 Login
                    </Link>

                </div>

            </nav>

            {/* MENU MOBILE */}
            <div className={`menu2 ${menuAberto ? "" : "disable"}`}>

                <ul>

                    <li>
                        <a
                            href="/#pao"
                            onClick={(e) => {
                                e.preventDefault();
                                irParaSecao("pao");
                            }}
                        >
                            Pães
                        </a>
                    </li>

                    <li>
                        <a
                            href="/#bolos"
                            onClick={(e) => {
                                e.preventDefault();
                                irParaSecao("bolos");
                            }}
                        >
                            Doces
                        </a>
                    </li>

                    <li>
                        <a
                            href="/#folhados"
                            onClick={(e) => {
                                e.preventDefault();
                                irParaSecao("folhados");
                            }}
                        >
                            Salgados
                        </a>
                    </li>

                </ul>

            </div>

        </header>
    );
}

export default Header;
