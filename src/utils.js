export function toParams(query) {
  const q = query.replace(/^(\?|#)/, '');

  if (!q) {
    return {};
  }

  return q.split('&').reduce((values, param) => {
    const [key, value] = param.split('=');

    if (!key) {
      return values;
    }

    return {
      ...values,
      [decodeURIComponent(key)]: decodeURIComponent(value || ''),
    };
  }, {});
}

export function toQuery(params, delimiter = '&') {
  const keys = Object.keys(params).filter((key) => params[key] !== undefined && params[key] !== null);

  return keys.reduce((str, key, index) => {
    let query = `${str}${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;

    if (index < (keys.length - 1)) {
      query += delimiter;
    }

    return query;
  }, '');
}
