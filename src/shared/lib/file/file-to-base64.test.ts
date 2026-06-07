import { afterEach, describe, expect, it, vi } from 'vitest';
import { fileToBase64 } from './file-to-base64';

class MockFileReader {
  static nextResult: string | ArrayBuffer | null = null;
  static shouldFail = false;

  result: string | ArrayBuffer | null = null;
  onload: null | (() => void) = null;
  onerror: null | (() => void) = null;

  readAsDataURL() {
    if (MockFileReader.shouldFail) {
      this.onerror?.();
      return;
    }

    this.result = MockFileReader.nextResult;
    this.onload?.();
  }
}

describe('fileToBase64', () => {
  afterEach(() => {
    MockFileReader.nextResult = null;
    MockFileReader.shouldFail = false;
    vi.unstubAllGlobals();
  });

  it('resolves base64 string result', async () => {
    MockFileReader.nextResult = 'data:image/png;base64,abc123';
    vi.stubGlobal('FileReader', MockFileReader);

    await expect(fileToBase64(new File(['test'], 'avatar.png', { type: 'image/png' }))).resolves.toBe(
      'data:image/png;base64,abc123'
    );
  });

  it('rejects when FileReader fails', async () => {
    MockFileReader.shouldFail = true;
    vi.stubGlobal('FileReader', MockFileReader);

    await expect(fileToBase64(new File(['test'], 'avatar.png', { type: 'image/png' }))).rejects.toThrow(
      'Failed to read file'
    );
  });

  it('rejects non-string FileReader result', async () => {
    MockFileReader.nextResult = new ArrayBuffer(8);
    vi.stubGlobal('FileReader', MockFileReader);

    await expect(fileToBase64(new File(['test'], 'avatar.png', { type: 'image/png' }))).rejects.toThrow(
      'Failed to convert file to base64'
    );
  });
});
