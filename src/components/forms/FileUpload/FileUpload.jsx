import React from 'react';
import styles from './FileUpload.module.css';
import { UploadCloud } from 'lucide-react';

export const FileUpload = ({ label = 'Upload Studio Photo or Video', onChange, accept = 'image/*,video/*', ...props }) => {
  return (
    <div className={styles.dropzone}>
      <UploadCloud size={32} className={styles.icon} />
      <span className={styles.title}>{label}</span>
      <span className={styles.subtitle}>Drag & drop high-resolution media, or click to browse</span>
      <input type="file" accept={accept} onChange={onChange} style={{ display: 'none' }} {...props} />
    </div>
  );
};
