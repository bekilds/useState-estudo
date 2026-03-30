import { useState } from 'react';

export default function ModoEscuro() {
    const [modoEscuro, setModoEscuro] = useState(false);

    const alternarModo = () => {
        setModoEscuro(!modoEscuro);
    };

    return (
        <div
            style={{
                height: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                backgroundColor: modoEscuro ? '#121212' : '#f2f2f2',
                color: modoEscuro ? '#fff' : '#000',
            }}>
            <h1 style={{ color: modoEscuro ? '#fff' : '#000' }}>
                {' '}
                {modoEscuro ? '🥶Modo Escuro' : '🌞 Modo Claro'}
            </h1>

            <button
                onClick={alternarModo}
                style={{
                    padding: '10px 20px',
                    fontSize: '16px',
                    borderRadius: '5px',
                    border: '1px solid',
                    cursor: 'pointer',
                    backgroundColor: modoEscuro ? '#333' : '#fff',
                    color: modoEscuro ? '#fff' : '#000',
                }}>
                {modoEscuro ? 'Alternar para Modo Claro' : 'Alternar para Modo Escuro'}
            </button>
        </div>
    );
}
