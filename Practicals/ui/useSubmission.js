import { useState } from 'react';

export default function useSubmission() {
  const [status, setStatus] = useState({ busy: false, message: '', error: '' });
  async function submit(action) {
    setStatus({ busy: true, message: '', error: '' });
    try {
      const message = await action();
      setStatus({ busy: false, message, error: '' });
    } catch (error) {
      setStatus({ busy: false, message: '', error: error.message });
    }
  }
  return { ...status, submit };
}
