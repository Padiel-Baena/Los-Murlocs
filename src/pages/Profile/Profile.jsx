import "../../styles/Inicio.css";

function Profile() {
    return (
        <main>
            <h1>Perfil</h1>

            <div>
                <h2>¡Hola, usuario!</h2>
                <h3>Tu información:</h3>
            </div>

            <section aria-labelledby="titulo-formulario">
                <form method="post">
                    <div>
                        <h2 id="titulo-formulario">Datos personales:</h2>

                        <label htmlFor="nombre" className="form-label">
                            Nombre
                        </label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            className="form-control"
                            placeholder="Ej: Nombre Apellido Apellido"
                            required
                        />

                        <label htmlFor="correo" className="form-label">
                            Email
                        </label>
                        <input
                            type="email"
                            id="correo"
                            name="correo"
                            className="form-control"
                            placeholder="Ej: micorreo@example.com"
                            required
                        />

                        <label htmlFor="telefono" className="form-label">
                            Número de teléfono
                        </label>
                        <input
                            type="tel"
                            id="telefono"
                            name="telefono"
                            className="form-control"
                            placeholder="Ej: 000 00 00 00"
                            required
                        />

                        <button type="submit">
                            Guardar campos
                        </button>
                    </div>
                </form>
            </section>
        </main>
    );
}

export default Profile;
