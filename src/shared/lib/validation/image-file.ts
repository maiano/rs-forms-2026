export const MAX_IMAGE_FILE_SIZE_BYTES = 2 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg'] as const;
const ALLOWED_IMAGE_EXTENSIONS = ['.png', '.jpeg', '.jpg'] as const;

export function isAllowedImageType(type: string) {
  return ALLOWED_IMAGE_TYPES.includes(type as (typeof ALLOWED_IMAGE_TYPES)[number]);
}

export function hasAllowedImageExtension(fileName: string) {
  const normalizedFileName = fileName.toLowerCase();

  return ALLOWED_IMAGE_EXTENSIONS.some((extension) => normalizedFileName.endsWith(extension));
}

export function validateImageFile(file: File | undefined) {
  if (!file) {
    return 'Image is required';
  }

  if (!isAllowedImageType(file.type) || !hasAllowedImageExtension(file.name)) {
    return 'Upload a PNG or JPEG image';
  }

  if (file.size > MAX_IMAGE_FILE_SIZE_BYTES) {
    return 'Image must be 2MB or smaller';
  }

  return null;
}
