import { useState } from 'react';
import { api, fileUrl } from '../api/client';

// Upload banyak foto sekaligus (mis. background hero berganti-ganti).
export default function MultiImageUpload({ label, values = [], onChange, max = 10 }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFiles(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError('');
    try {
      const uploaded = await Promise.all(
        files.map((file) => api.uploadFile(file).then((r) => r.url))
      );
      onChange([...values, ...uploaded].slice(0, max));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  function remove(idx) {
    onChange(values.filter((_, i) => i !== idx));
  }

  function move(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= values.length) return;
    const next = [...values];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  }

  return (
    <div className="field">
      {label && <label>{label}</label>}
      {values.length > 0 && (
        <div className="multi-image-grid">
          {values.map((v, i) => (
            <div className="multi-image-item" key={i}>
              <img src={fileUrl(v)} alt={`background ${i + 1}`} />
              <div className="multi-image-actions">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} title="Pindah ke kiri">&#8592;</button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === values.length - 1} title="Pindah ke kanan">&#8594;</button>
                <button type="button" className="danger" onClick={() => remove(i)} title="Hapus">&#10005;</button>
              </div>
              {i === 0 && <span className="multi-image-badge">Utama</span>}
            </div>
          ))}
        </div>
      )}
      <input type="file" accept="image/*" multiple onChange={handleFiles} disabled={uploading} />
      {uploading && <span className="hint">Mengunggah...</span>}
      {error && <span className="error-text">{error}</span>}
      {values.length === 0 && <p className="hint">Belum ada foto. Unggah satu atau lebih untuk background berganti otomatis.</p>}
    </div>
  );
}
