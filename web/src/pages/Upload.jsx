import React, { useState } from 'react';
import axios from 'axios';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');
  const [progress, setProgress] = useState(0);

  async function onUpload(e) {
    e.preventDefault();

    if (!file) {
      setStatus('Select a file');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result.split(',')[1];
      const user = localStorage.getItem('expiry_user') || 'user-demo';

      setStatus('Uploading...');
      setProgress(0);

      try {
        const res = await axios.post(
          '/api/UploadDocument',
          {
            filename: file.name,
            contentBase64: base64,
            contentType: file.type,
            user,
          },
          {
            onUploadProgress: (event) => {
              if (event.total) {
                const percent = Math.round((event.loaded * 100) / event.total);
                setProgress(percent);
              }
            },
          }
        );

        setStatus('Uploaded: ' + (res.data.entity.expiryDate || 'unknown expiry'));
      } catch (err) {
        setStatus('Error: ' + (err.response?.data?.error || err.message));
      } finally {
        setProgress(0);
      }
    };

    reader.readAsDataURL(file);
  }

  return (
    <div className="page upload-page">
      <div className="card">
        <h2>Upload Document</h2>
        <p className="muted">
          Drop or choose a file and we'll extract the expiry date automatically.
        </p>

        <form onSubmit={onUpload} style={{ marginTop: 12 }}>
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          <button type="submit" className="btn-primary" style={{ marginLeft: 8 }}>
            Upload
          </button>
        </form>

        {progress > 0 && (
          <div className="progress-bar-container" style={{ marginTop: 12 }}>
            <div
              className="progress-bar"
              style={{
                width: `${progress}%`,
                height: '8px',
                backgroundColor: '#4caf50',
                borderRadius: '4px',
                transition: 'width 0.3s',
              }}
            />
          </div>
        )}

        <div className="status" style={{ marginTop: 12 }}>
          {status}
        </div>
      </div>
    </div>
  );
}
