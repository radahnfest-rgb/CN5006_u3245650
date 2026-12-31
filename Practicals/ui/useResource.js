import { useEffect, useState } from 'react';

export default function useResource(url, request) {
  const [state, setState] = useState({ data: null, error: '', loading: true });
  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, error: '', loading: true });
    request(url, controller.signal).then(data => {
      if (!controller.signal.aborted) setState({ data, error: '', loading: false });
    }).catch(error => {
      if (!controller.signal.aborted) setState({ data: null, error: error.message, loading: false });
    });
    return () => controller.abort();
  }, [url, request]);
  return state;
}
