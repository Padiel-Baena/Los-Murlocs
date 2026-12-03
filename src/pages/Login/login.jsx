
import { useState } from "react";
import { Link } from "react-router";
import "../../styles/login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(false);
    const [feedback, setFeedback] = useState({
        message: "",
        type: ""
    });

    // Mostrar u ocultar contraseña
    const togglePassword = () => {
        setShowPassword(!showPassword);
    };

    // Validar formulario
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email.trim() || !password) {
            setFeedback({
                message: "Por favor, completa todos los campos.",
                type: "error"
            });
            return;
        }

        // Comprobación provisional
        if (email.trim() === "d" && password === "g") {
            setFeedback({
                message: "¡Inicio de sesión correcto! Redirigiendo...",
                type: "success"
            });
        } else {
            setFeedback({
                message: "Correo o contraseña incorrectos.",
                type: "error"
            });
        }
    };

    return (
        <main className="login-card">

            <div className="login-header">
                <h2>BIENVENIDO</h2>
                <p>Introduce tus credenciales para iniciar sesión</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>

                <div className="form-group">
                    <label htmlFor="email">
                        Correo Electrónico o DNI:
                    </label>

                    <input
                        type="text"
                        id="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Introduce correo / DNI..."
                        autoComplete="username"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="passwd">
                        Contraseña:
                    </label>

                    <div className="input-wrap">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="passwd"
                            name="passwd"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Introduce contraseña..."
                            autoComplete="current-password"
                        />

                        <button
                            type="button"
                            className="toggle-password"
                            onClick={togglePassword}
                        >
                            {showPassword ? "Ocultar" : "Mostrar"}
                        </button>
                    </div>
                </div>

                <div className="form-options">
                    <label className="remember-me">
                        <input
                            type="checkbox"
                            name="remember"
                            checked={remember}
                            onChange={(e) => setRemember(e.target.checked)}
                        />
                        Recordarme
                    </label>

                    <a href="#" className="forgot-passwd">
                        ¿No recuerdas tu contraseña?
                    </a>
                </div>

                <button type="submit" className="btn-submit">
                    Iniciar Sesión
                </button>

                <p
                    className={`feedback ${feedback.type}`}
                    aria-live="polite"
                >
                    {feedback.message}
                </p>

            </form>

            <p className="no-cuenta">
                ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
            </p>

        </main>
    );
}

export default Login;
