export interface ParsedDriveLink {
  isConfigured: boolean;
  isFolder: boolean;
  viewUrl: string | null;
  previewUrl: string | null;
  directDownloadUrl: string | null;
}

const PLACEHOLDER_MARKERS = [
  'REPLACE_WITH_',
  'YOUR_FILE_ID',
  'YOUR_FOLDER_ID',
  'EXAMPLE_ID',
];

const FILE_ID_PATTERN = /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/;
const OPEN_ID_PATTERN = /drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/;
const FOLDER_ID_PATTERN = /drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([a-zA-Z0-9_-]+)/;

export function parseGoogleDriveLink(rawUrl: string): ParsedDriveLink {
  const trimmed = rawUrl.trim();

  if (
    !trimmed ||
    !trimmed.startsWith('https://drive.google.com/') ||
    PLACEHOLDER_MARKERS.some((marker) => trimmed.includes(marker))
  ) {
    return {
      isConfigured: false,
      isFolder: false,
      viewUrl: null,
      previewUrl: null,
      directDownloadUrl: null,
    };
  }

  const folderMatch = trimmed.match(FOLDER_ID_PATTERN);
  if (folderMatch?.[1]) {
    const folderId = folderMatch[1];
    return {
      isConfigured: true,
      isFolder: true,
      viewUrl: `https://drive.google.com/drive/folders/${folderId}?usp=sharing`,
      previewUrl: null,
      directDownloadUrl: null,
    };
  }

  const fileMatch = trimmed.match(FILE_ID_PATTERN) ?? trimmed.match(OPEN_ID_PATTERN);
  if (fileMatch?.[1]) {
    const fileId = fileMatch[1];
    return {
      isConfigured: true,
      isFolder: false,
      viewUrl: `https://drive.google.com/file/d/${fileId}/view?usp=sharing`,
      previewUrl: `https://drive.google.com/file/d/${fileId}/preview`,
      directDownloadUrl: `https://drive.google.com/uc?export=download&id=${fileId}`,
    };
  }

  return {
    isConfigured: true,
    isFolder: false,
    viewUrl: trimmed,
    previewUrl: null,
    directDownloadUrl: null,
  };
}
