import styles from "./Login.module.css";
import { FiMail, FiLock, FiEye } from "react-icons/fi";
import { FaChartSimple } from "react-icons/fa6";
import financas from "../assets/financas.png";

import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function fazerLogin() {
    console.log(email);
  }

  return (
    <main className={styles.pagina}>
      <div className={styles.container}>
        <section className={styles.ladoEsquerdo}>
          <div className={styles.formaSuperior}></div>
          <div className={styles.formaInferior}></div>

          <div className={styles.conteudoEsquerdo}>
            <h1>Controle suas finanças de forma simples e prática</h1>

            <p>Acompanhe seus gastos, receitas e seu saldo em um só lugar.</p>

            <img
              src={financas}
              alt="Ilustração de controle financeiro"
              className={styles.ilustracao}
            />
          </div>
        </section>

        <section className={styles.ladoDireito}>
          <div className={styles.conteudoDireito}>
            <div className={styles.areaLogo}>
              <div className={styles.iconeLogo}>
                <FaChartSimple />
              </div>

              <div>
                <h2>AlbarFin</h2>
                <p>Controle Financeiro</p>
              </div>
            </div>

            <h2 className={styles.titulo}>Entrar na sua conta</h2>

            <form className={styles.formulario}>
              <div className={styles.grupoCampo}>
                <label htmlFor="email">E-mail</label>

                <div className={styles.campo}>
                  <FiMail />

                  <input
                    id="email"
                    type="email"
                    placeholder="Digite seu e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.grupoCampo}>
                <label htmlFor="senha">Senha</label>

                <div className={styles.campo}>
                  <FiLock />

                  <input
                    id="senha"
                    type="password"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                  />

                  <FiEye />
                </div>
              </div>

              <button type="button" className={styles.esqueceuSenha}>
                Esqueceu sua senha?
              </button>

              <button
                type="button"
                className={styles.botaoEntrar}
                onClick={fazerLogin}
              >
                Entrar
              </button>
            </form>

            <div className={styles.divisor}>
              <span></span>
              <p>Ainda não tem uma conta?</p>
              <span></span>
            </div>

            <button type="button" className={styles.criarConta}>
              Criar conta
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;
