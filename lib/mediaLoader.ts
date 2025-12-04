import fs from 'fs';
import path from 'path';

export interface MediaItem {
    id: string;
    name: string;
    type: 'file' | 'folder';
    path: string; // Public URL path
    fileType?: 'image' | 'video' | 'audio' | 'document' | 'other';
    children?: MediaItem[];
}

const MEDIA_ROOT = path.join(process.cwd(), 'public/media');

function getFileType(filename: string): MediaItem['fileType'] {
    const ext = path.extname(filename).toLowerCase();
    if (['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext)) return 'image';
    if (['.mp4', '.webm', '.mov'].includes(ext)) return 'video';
    if (['.mp3', '.wav', '.ogg'].includes(ext)) return 'audio';
    if (['.pdf', '.doc', '.docx', '.ppt', '.pptx'].includes(ext)) return 'document';
    return 'other';
}

export async function getMediaContent(dirPath: string = ''): Promise<MediaItem[]> {
    const fullPath = path.join(MEDIA_ROOT, dirPath);

    if (!fs.existsSync(fullPath)) {
        return [];
    }

    const items = await fs.promises.readdir(fullPath, { withFileTypes: true });

    const mediaItems: MediaItem[] = await Promise.all(items.map(async (item) => {
        const relativePath = path.join(dirPath, item.name);
        const publicUrl = `/media/${relativePath}`; // URL for frontend

        if (item.isDirectory()) {
            const children = await getMediaContent(relativePath);
            return {
                id: relativePath,
                name: item.name,
                type: 'folder',
                path: publicUrl,
                children
            };
        } else {
            return {
                id: relativePath,
                name: item.name,
                type: 'file',
                path: publicUrl,
                fileType: getFileType(item.name)
            };
        }
    }));

    return mediaItems;
}
