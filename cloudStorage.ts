// Cloud Storage Utilities for MobiChef
// Supports multiple providers: AWS S3, Cloudinary, etc.

interface UploadResult {
  url: string;
  publicId: string;
  size: number;
  type: string;
}

interface CloudStorageConfig {
  provider: 'aws' | 'cloudinary' | 'local';
  aws?: {
    accessKeyId: string;
    secretAccessKey: string;
    region: string;
    bucket: string;
  };
  cloudinary?: {
    cloudName: string;
    apiKey: string;
    apiSecret: string;
  };
}

// Default configuration (can be overridden with environment variables)
const config: CloudStorageConfig = {
  provider: (process.env.NEXT_PUBLIC_STORAGE_PROVIDER as any) || 'local',
  aws: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
    region: process.env.AWS_REGION || 'us-east-1',
    bucket: process.env.AWS_S3_BUCKET || 'mobichef-uploads'
  },
  cloudinary: {
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || ''
  }
};

// Utility functions
export const generateUniqueFileName = (originalName: string): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2);
  const extension = originalName.split('.').pop();
  return `${timestamp}-${random}.${extension}`;
};

export const validateFile = (file: File, options: {
  maxSize?: number;
  allowedTypes?: string[];
} = {}): { valid: boolean; error?: string } => {
  const maxSize = options.maxSize || 10 * 1024 * 1024; // 10MB default
  const allowedTypes = options.allowedTypes || ['image/jpeg', 'image/png', 'image/webp'];

  if (file.size > maxSize) {
    return { valid: false, error: `File size must be less than ${maxSize / 1024 / 1024}MB` };
  }

  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: `File type ${file.type} is not allowed` };
  }

  return { valid: true };
};

// AWS S3 Upload (for production)
export const uploadToS3 = async (file: File, folder: string = 'general'): Promise<UploadResult> => {
  try {
    // This would require server-side implementation
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    const response = await fetch('/api/upload/s3', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    return await response.json();
  } catch (error) {
    console.error('S3 upload error:', error);
    throw error;
  }
};

// Cloudinary Upload (alternative cloud solution)
export const uploadToCloudinary = async (file: File, folder: string = 'mobichef'): Promise<UploadResult> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'mobichef_uploads'); // Configure in Cloudinary
    formData.append('folder', folder);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${config.cloudinary?.cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error('Cloudinary upload failed');
    }

    const result = await response.json();

    return {
      url: result.secure_url,
      publicId: result.public_id,
      size: result.bytes,
      type: result.format
    };
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
};

// Local storage for development/demo
export const uploadToLocal = async (file: File, folder: string = 'uploads'): Promise<UploadResult> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = {
        url: reader.result as string,
        publicId: generateUniqueFileName(file.name),
        size: file.size,
        type: file.type
      };
      resolve(result);
    };
    reader.readAsDataURL(file);
  });
};

// Main upload function that routes to appropriate provider
export const uploadFile = async (file: File, folder: string = 'general'): Promise<UploadResult> => {
  // Validate file first
  const validation = validateFile(file);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  switch (config.provider) {
    case 'aws':
      return uploadToS3(file, folder);
    case 'cloudinary':
      return uploadToCloudinary(file, folder);
    case 'local':
    default:
      return uploadToLocal(file, folder);
  }
};

// Upload multiple files
export const uploadMultipleFiles = async (files: File[], folder: string = 'general'): Promise<UploadResult[]> => {
  const uploadPromises = files.map(file => uploadFile(file, folder));
  return Promise.all(uploadPromises);
};

// Delete file (for supported providers)
export const deleteFile = async (publicId: string): Promise<boolean> => {
  try {
    const response = await fetch('/api/upload/delete', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ publicId, provider: config.provider }),
    });

    return response.ok;
  } catch (error) {
    console.error('Delete file error:', error);
    return false;
  }
};

// Get optimized image URL (for Cloudinary)
export const getOptimizedImageUrl = (publicId: string, options: {
  width?: number;
  height?: number;
  quality?: number;
  format?: string;
} = {}): string => {
  if (config.provider === 'cloudinary' && config.cloudinary?.cloudName) {
    const { width, height, quality = 80, format = 'auto' } = options;
    let transformation = `f_${format},q_${quality}`;

    if (width) transformation += `,w_${width}`;
    if (height) transformation += `,h_${height},c_fill`;

    return `https://res.cloudinary.com/${config.cloudinary.cloudName}/image/upload/${transformation}/${publicId}`;
  }

  // Return original URL for other providers
  return publicId;
};
