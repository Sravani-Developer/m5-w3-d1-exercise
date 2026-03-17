import React from 'react';
import ReactDOM from 'react-dom';
import OAuth2Login from '../OAuth2Login.jsx';
import PopupWindow from '../PopupWindow.js';

describe('OAuth2Login', () => {
  const defaultProps = {
    authorizationUrl: 'https://foo.test/authorize',
    clientId: 'foo',
    redirectUri: 'http://foo.test/auth/OAuth2',
    responseType: 'code',
    onSuccess: jest.fn(),
    onFailure: jest.fn(),
  };

  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
    container = null;
    jest.restoreAllMocks();
  });

  test('renders defaults', () => {
    ReactDOM.render(<OAuth2Login {...defaultProps} />, container);

    const button = container.querySelector('button');

    expect(button).not.toBeNull();
    expect(button.textContent).toBe('Login');
    expect(button.className).toBe('');
  });

  test('renders with provided button text and className', () => {
    ReactDOM.render(
      <OAuth2Login {...defaultProps} buttonText="Sign in" className="foobar" />,
      container,
    );

    const button = container.querySelector('button');

    expect(button.textContent).toBe('Sign in');
    expect(button.className).toBe('foobar');
  });

  test('opens OAuth dialog with encoded query params', () => {
    const popup = {
      then: jest.fn(() => popup),
      catch: jest.fn(() => popup),
    };
    const openSpy = jest.spyOn(PopupWindow, 'open').mockReturnValue(popup);

    ReactDOM.render(
      <OAuth2Login
        {...defaultProps}
        scope="user:email repo"
        state="csrf token"
      />,
      container,
    );

    container.querySelector('button').dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(openSpy).toHaveBeenCalledWith(
      'Login',
      'https://foo.test/authorize?client_id=foo&scope=user%3Aemail%20repo&redirect_uri=http%3A%2F%2Ffoo.test%2Fauth%2FOAuth2&response_type=code&state=csrf%20token',
      expect.objectContaining({
        height: 440,
        width: 680,
      }),
      { locationKey: 'search' },
    );
  });
});
