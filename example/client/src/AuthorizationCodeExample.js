import React, { useState } from 'react';
import OAuth2Login from '../../../src/OAuth2Login';
import ErrorAlert from './ErrorAlert';
import {
  authorizationUrl,
  clientId,
  redirectUri,
  serverUrl,
} from './settings-code';

export default function AuthorizationCodeExample() {
  const [accessToken, setAccessToken] = useState(null);
  const [error, setError] = useState(null);

  // You can test this with a GitHub OAuth2 app (provided test server supports GitHub and Spotify)
  const onSuccess = ({ code }) => fetch(`${serverUrl}/github/token?code=${code}`)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Token exchange failed with status ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      if (!data.access_token) {
        throw new Error(data.error || 'Access token not found in server response');
      }
      setError(null);
      setAccessToken(data.access_token);
    })
    .catch(setError);

  return (
    <div className="column">
      {
        error && <ErrorAlert error={error} />
      }
      <OAuth2Login
        authorizationUrl={authorizationUrl}
        clientId={clientId}
        redirectUri={redirectUri}
        responseType="code"
        buttonText="Auth code login"
        onSuccess={onSuccess}
        onFailure={setError}
      />
      {
        accessToken && <p>Access token: {accessToken}</p>
      }
    </div>
  );
}
