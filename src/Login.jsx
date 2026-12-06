
import { useState } from "react";
import "./Login.css";

function Login() {

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    function entrar(e) {
        e.preventDefault();

        if (!email || !senha) {
            alert("Preencha todos os campos");
            return;
        }

        alert("Login realizado com sucesso!");
    }

    return (

        <div className="login-container">

            <form className="login-box" onSubmit={entrar}>

                <h1>Login</h1>

                <p>Acesse sua conta</p>

                <label>E-mail</label>

                <input
                    type="email"
                    placeholder="Digite seu e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label>Senha</label>

                <input
                    type="password"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />

                <button type="submit">
                    Entrar
                </button>

            </form>

        </div>

    );
}

export default Login;
