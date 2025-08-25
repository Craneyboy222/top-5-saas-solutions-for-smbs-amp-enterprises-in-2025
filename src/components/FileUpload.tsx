import React, { useState } from 'react';

const FileUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
    }
  };

  return (
    <div className="file-upload" aria-label="File upload">
      <input type="file" onChange={handleFileChange} className="border p-2" />
      {file && <p>Selected file: {file.name}</p>}
    </div>
  );
};

export default FileUpload;