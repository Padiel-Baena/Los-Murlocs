
import { useState } from "react";
import { Link } from "react-router";
import "../../styles/login.css";

function Register() {
    const [name, setName] = useState("");
    const [dni, setDni] = useState("");
    const [telefono, setTelefono] = useState("");
    const [email, setEmail] = useState("");
    const [emailConfirm, setEmailConfirm] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
    const [remember, setRemember] = useState(false);

    const [feedback, setFeedback] = useState({
        message: "",
        type: ""
    });

    // Validar DNI español
    const validarDNI = (dni) => {
        const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
        const limpio = dni.trim().toUpperCase();

        if (!/^\d{8}[A-Z]$/.test(limpio)) {
            return false;
        }

        const numero = parseInt(limpio.slice(0, 8), 10);
        const letra = limpio.slice(8);

        return letras[numero % 23] === letra;
    };

    // Validar teléfono
    const validarTel = (tel) => {
        return /^[0-9]{9}$/.test(tel);
    };

    // Validar correo electrónico
    const validarEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    // Mostrar mensaje de feedback
    const mostrarFeedback = (message, type) => {
        setFeedback({ message, type });
    };

    // Validar formulario
    const handleSubmit = (e) => {
        e.preventDefault();

        setFeedback({ message: "", type: "" });

        // Comprobar campos vacíos
        if (
            !name.trim() ||
            !dni.trim() ||
            !telefono.trim() ||
            !email.trim() ||
            !emailConfirm.trim() ||
            !password ||
            !passwordConfirm
        ) {
            mostrarFeedback(
                "Por favor, completa todos los campos.",
                "error"
            );
            return;
        }

        // Comprobar DNI
        if (!validarDNI(dni)) {
            mostrarFeedback(
                "Por favor, escribe un DNI válido.",
                "error"
            );
            return;
        }

        // Comprobar teléfono
        if (!validarTel(telefono)) {
            mostrarFeedback(
                "Introduce un teléfono válido de 9 dígitos.",
                "error"
            );
            return;
        }

        // Comprobar correo electrónico
        if (!validarEmail(email)) {
            mostrarFeedback(
                "Introduce un correo electrónico válido.",
                "error"
            );
            return;
        }

        // Comprobar que los correos coinciden
        if (email !== emailConfirm) {
            mostrarFeedback(
                "Los correos electrónicos no coinciden.",
                "error"
            );
            return;
        }

        // Comprobar longitud de contraseña
        if (password.length < 8) {
            mostrarFeedback(
                "La contraseña debe tener al menos 8 caracteres.",
                "error"
            );
            return;
        }

        // Comprobar que las contraseñas coinciden
        if (password !== passwordConfirm) {
            mostrarFeedback(
                "Las contraseñas no coinciden.",
                "error"
            );
            return;
        }

        // Todos los datos son correctos
        mostrarFeedback(
            "¡Todos los datos son correctos!",
            "success"
        );
    };

    return (
        <main className="login-card">

            <div className="login-header">
                <h2>BIENVENIDO</h2>
                <p>Introduce tus credenciales para crear una cuenta</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>

                {/* Nombre */}
                <div className="form-group">
                    <label htmlFor="name">Nombre:</label>

                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        autoComplete="given-name"
                        placeholder="Introduce tu nombre..."
                    />
                </div>

                {/* DNI */}
                <div className="form-group">
                    <label htmlFor="dni">DNI:</label>

                    <div className="input-wrap">
                        <input
                            type="text"
                            id="dni"
                            name="dni"
                            value={dni}
                            onChange={(e) =>
                                setDni(
                                    e.target.value
                                        .toUpperCase()
                                        .replace(/[^0-9A-Z]/g, "")
                                        .slice(0, 9)
                                )
                            }
                            required
                            maxLength={9}
                            placeholder="Introduce DNI..."
                        />
                    </div>
                </div>

                {/* Teléfono */}
                <div className="form-group">
                    <label htmlFor="telefono">Nº de teléfono:</label>

                    <input
                        type="tel"
                        id="telefono"
                        name="telefono"
                        value={telefono}
                        onChange={(e) =>
                            setTelefono(
                                e.target.value
                                    .replace(/[^0-9]/g, "")
                                    .slice(0, 9)
                            )
                        }
                        placeholder="Introduce tu teléfono..."
                        inputMode="numeric"
                        autoComplete="tel-national"
                        maxLength={9}
                        required
                    />
                </div>

                {/* Correos electrónicos */}
                <div className="form-email">

                    <div className="form-group">
                        <label htmlFor="email">
                            Correo electrónico:
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                            placeholder="Introduce correo electrónico..."
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email-confirm">
                            Confirma correo electrónico:
                        </label>

                        <input
                            type="email"
                            id="email-confirm"
                            name="email-confirm"
                            value={emailConfirm}
                            onChange={(e) =>
                                setEmailConfirm(e.target.value)
                            }
                            required
                            placeholder="Confirma correo electrónico..."
                        />
                    </div>

                </div>

                {/* Contraseñas */}
                <div className="form-passwd">

                    <div className="form-group">
                        <label htmlFor="passwd">Contraseña:</label>

                        <div className="input-wrap">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="passwd"
                                name="passwd"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                                minLength={8}
                                autoComplete="new-password"
                                placeholder="Introduce contraseña..."
                            />

                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? "Ocultar" : "Mostrar"}
                            </button>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="passwd-confirm">
                            Confirma contraseña:
                        </label>

                        <div className="input-wrap">
                            <input
                                type={
                                    showPasswordConfirm
                                        ? "text"
                                        : "password"
                                }
                                id="passwd-confirm"
                                name="passwd-confirm"
                                value={passwordConfirm}
                                onChange={(e) =>
                                    setPasswordConfirm(e.target.value)
                                }
                                required
                                minLength={8}
                                autoComplete="new-password"
                                placeholder="Confirma contraseña..."
                            />

                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() =>
                                    setShowPasswordConfirm(
                                        !showPasswordConfirm
                                    )
                                }
                            >
                                {showPasswordConfirm ? "Ocultar" : "Mostrar"}
                            </button>
                        </div>
                    </div>

                </div>

                {/* Opciones */}
                <div className="form-options">
                    <label className="remember-me">
                        <input
                            type="checkbox"
                            name="remember"
                            checked={remember}
                            onChange={(e) =>
                                setRemember(e.target.checked)
                            }
                        />
                        Recordarme
                    </label>
                </div>

                {/* Botón de registro */}
                <button type="submit" className="btn-submit">
                    Crear cuenta
                </button>

                <p className={`feedback ${feedback.type}`} aria-live="polite">
                    {feedback.message}
                </p>

            </form>

            <p className="no-cuenta">
                ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
            </p>

        </main>
    );
}

export default Register;
