import { describe, expect, it } from 'vitest';
import {
  MAX_IMAGE_FILE_SIZE_BYTES,
  hasAllowedImageExtension,
  isAllowedImageType,
  validateImageFile,
} from './image-file';

function createImageFile(name: string, type: string, size = 10) {
  return new File([new Uint8Array(size)], name, { type });
}

describe('image-file validation', () => {
  it('accepts png and jpeg mime types', () => {
    expect(isAllowedImageType('image/png')).toBe(true);
    expect(isAllowedImageType('image/jpeg')).toBe(true);
    expect(isAllowedImageType('image/gif')).toBe(false);
  });

  it('accepts supported file extensions', () => {
    expect(hasAllowedImageExtension('avatar.png')).toBe(true);
    expect(hasAllowedImageExtension('avatar.JPG')).toBe(true);
    expect(hasAllowedImageExtension('avatar.gif')).toBe(false);
  });

  it('requires image file', () => {
    expect(validateImageFile(undefined)).toBe('Image is required');
  });

  it('rejects unsupported image type or extension', () => {
    expect(validateImageFile(createImageFile('avatar.gif', 'image/gif'))).toBe(
      'Upload a PNG or JPEG image'
    );
  });

  it('rejects images larger than the configured limit', () => {
    const largeFile = createImageFile(
      'avatar.png',
      'image/png',
      MAX_IMAGE_FILE_SIZE_BYTES + 1
    );

    expect(validateImageFile(largeFile)).toBe('Image must be 2MB or smaller');
  });

  it('accepts valid images', () => {
    const file = createImageFile('avatar.jpeg', 'image/jpeg');

    expect(validateImageFile(file)).toBeNull();
  });
});
