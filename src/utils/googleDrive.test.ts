import { describe, expect, it } from 'vitest';
import { parseGoogleDriveLink } from './googleDrive';

describe('parseGoogleDriveLink', () => {
  it('flags placeholder Google Drive links as unconfigured', () => {
    const result = parseGoogleDriveLink(
      'https://drive.google.com/file/d/REPLACE_WITH_ARCH_PDF_ID/view?usp=sharing'
    );
    expect(result.isConfigured).toBe(false);
    expect(result.viewUrl).toBeNull();
  });

  it('parses standard public file share links into preview and download URLs', () => {
    const result = parseGoogleDriveLink(
      'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456/view?usp=sharing'
    );
    expect(result.isConfigured).toBe(true);
    expect(result.isFolder).toBe(false);
    expect(result.previewUrl).toBe(
      'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456/preview'
    );
    expect(result.directDownloadUrl).toBe(
      'https://drive.google.com/uc?export=download&id=1AbCdEfGhIjKlMnOpQrStUvWxYz123456'
    );
  });

  it('parses Google Drive folder links without inventing direct download links', () => {
    const result = parseGoogleDriveLink(
      'https://drive.google.com/drive/folders/1FolderIdExample987654321?usp=sharing'
    );
    expect(result.isConfigured).toBe(true);
    expect(result.isFolder).toBe(true);
    expect(result.directDownloadUrl).toBeNull();
    expect(result.viewUrl).toContain('1FolderIdExample987654321');
  });
});
