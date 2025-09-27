import React, { useState } from 'react';
import Button from '../../components/Button';
import Card from '../../components/Card';

const KYCUpload = ({ onUpload, onComplete }) => {
  const [documents, setDocuments] = useState({
    identity: null,
    address: null,
    selfie: null
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState({});

  const handleFileChange = (type, file) => {
    setDocuments(prev => ({
      ...prev,
      [type]: file
    }));
  };

  const handleUpload = async (type) => {
    const file = documents[type];
    if (!file) return;

    setIsUploading(true);
    try {
      const result = await onUpload(type, file);
      setUploadStatus(prev => ({
        ...prev,
        [type]: 'success'
      }));
    } catch (error) {
      setUploadStatus(prev => ({
        ...prev,
        [type]: 'error'
      }));
    } finally {
      setIsUploading(false);
    }
  };

  const isAllUploaded = Object.values(uploadStatus).every(status => status === 'success');

  const FileUpload = ({ type, label, description, acceptedTypes }) => (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
      <div className="space-y-4">
        <div>
          <h4 className="text-lg font-medium text-gray-900">{label}</h4>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
        
        <div>
          <input
            type="file"
            id={type}
            accept={acceptedTypes}
            onChange={(e) => handleFileChange(type, e.target.files[0])}
            className="hidden"
          />
          <label
            htmlFor={type}
            className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Choose File
          </label>
        </div>
        
        {documents[type] && (
          <div className="text-sm text-gray-600">
            Selected: {documents[type].name}
          </div>
        )}
        
        {documents[type] && (
          <Button
            onClick={() => handleUpload(type)}
            disabled={isUploading}
            variant="success"
            size="sm"
          >
            {isUploading ? 'Uploading...' : 'Upload'}
          </Button>
        )}
        
        {uploadStatus[type] === 'success' && (
          <div className="text-green-600 text-sm">✓ Uploaded successfully</div>
        )}
        
        {uploadStatus[type] === 'error' && (
          <div className="text-red-600 text-sm">✗ Upload failed</div>
        )}
      </div>
    </div>
  );

  return (
    <Card title="Identity Verification (KYC)" className="max-w-4xl mx-auto">
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
          <h3 className="text-sm font-medium text-blue-800 mb-2">Verification Required</h3>
          <p className="text-sm text-blue-700">
            To comply with regulations and ensure account security, we need to verify your identity. 
            Please upload the following documents:
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FileUpload
            type="identity"
            label="Government ID"
            description="Driver's license, passport, or national ID"
            acceptedTypes="image/*,.pdf"
          />
          
          <FileUpload
            type="address"
            label="Proof of Address"
            description="Utility bill, bank statement, or lease agreement"
            acceptedTypes="image/*,.pdf"
          />
          
          <FileUpload
            type="selfie"
            label="Selfie with ID"
            description="Photo of yourself holding your ID"
            acceptedTypes="image/*"
          />
        </div>
        
        <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
          <h4 className="text-sm font-medium text-gray-800 mb-2">Important Notes:</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• All documents must be clear and readable</li>
            <li>• Documents must be valid and not expired</li>
            <li>• Photos should be well-lit and in focus</li>
            <li>• Processing typically takes 1-3 business days</li>
          </ul>
        </div>
        
        {isAllUploaded && (
          <div className="text-center">
            <Button
              onClick={onComplete}
              variant="success"
              size="lg"
            >
              Complete Verification
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};

export default KYCUpload;
