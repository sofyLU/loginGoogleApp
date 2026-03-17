import React, { useState } from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import axios from 'axios';

const clientId = '1050505546114-rthdou6gjqcmf7684t7pdp6pkfa8blmt.apps.googleusercontent.com';

const GoogleLoginButton = () => {
  // Crear un estado para almacenar los datos del usuario
  const [userData, setUserData] = useState(null);
  const [googleData, setGoogleData] = useState(null);

  const handleSuccess = async (response) => {
    const { credential } = response;
    setGoogleData(credential);
    debugger
    try {
      // Enviar el token al backend para validarlo
      //const res = await axios.post('https://dev.cci.n5platform.com/api/v1/user/googleLogin', { token: credential });
      const res = await axios.post('http://localhost:5003/api/v1/user/googleLogin', { token: credential });

      // Guardar los datos del usuario en el estado
      setUserData(res.data);
      console.log('Login success:', res.data);
    } catch (error) {
      console.error('Error al enviar token al backend:', error);
    }
  };

  const handleError = () => {
    console.log('Error en el login');
  };

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <div>
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={handleError}
        />

        <span></span>
        <div>
          <p>Token: {googleData}</p>
        </div>

        {/* Mostrar la tabla solo si hay datos del usuario */}
        {userData && (
          <div style={{ marginTop: '20px' }}>
            <h3>Información del Usuario</h3>
            <table border="1" cellPadding="10">
              <thead>
                <tr>
                  <th>Campo</th>
                  <th>Valor</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Email</td>
                  <td>{userData.email}</td>
                </tr>
                <tr>
                  <td>Nombre</td>
                  <td>{userData.name} {userData.lastname}</td>
                </tr>
                {/* Añadir más campos según la respuesta que recibas */}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </GoogleOAuthProvider>
  );
};

export default GoogleLoginButton;
