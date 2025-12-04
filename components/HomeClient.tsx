'use client';

import dynamic from 'next/dynamic';
import { useThemeStore } from '@/stores/themeStore';
import { MediaItem } from '@/lib/mediaLoader';
import { useState } from 'react';
import { Folder, File, Image as ImageIcon, Video, Music, FileText } from 'lucide-react';

const Scene = dynamic(() => import('@/components/Scene/Scene'), { ssr: false });

interface HomeClientProps {
    media: MediaItem[];
}

export default function HomeClient({ media }: HomeClientProps) {
    const { setTheme, currentTheme } = useThemeStore();
    const [currentFolder, setCurrentFolder] = useState<MediaItem[]>(media);
    const [breadcrumbs, setBreadcrumbs] = useState<string[]>(['Home']);

    const handleFolderClick = (folder: MediaItem) => {
        if (folder.children) {
            setCurrentFolder(folder.children);
            setBreadcrumbs([...breadcrumbs, folder.name]);
        }
    };

    const handleBack = () => {
        // Simplified back navigation for demo - ideally would track history
        setCurrentFolder(media);
        setBreadcrumbs(['Home']);
    };

    const getIcon = (item: MediaItem) => {
        if (item.type === 'folder') return <Folder className="w-12 h-12 mb-2" />;
        if (item.fileType === 'image') return <ImageIcon className="w-12 h-12 mb-2" />;
        if (item.fileType === 'video') return <Video className="w-12 h-12 mb-2" />;
        if (item.fileType === 'audio') return <Music className="w-12 h-12 mb-2" />;
        return <FileText className="w-12 h-12 mb-2" />;
    };

    return (
        <main className="relative min-h-screen w-full overflow-hidden">
            <Scene />

            <div className="relative z-10 flex flex-col min-h-screen pointer-events-none p-8">
                <header className="flex justify-between items-center mb-12 pointer-events-auto">
                    <h1 className="text-4xl font-bold glass-panel px-6 py-2">Media Portfolio</h1>

                    <div className="flex gap-4">
                        {(['default', 'liquid', 'neon'] as const).map((t) => (
                            <button
                                key={t}
                                onClick={() => setTheme(t)}
                                className={`px-4 py-2 rounded-lg transition-all capitalize ${currentTheme === t ? 'bg-primary text-white' : 'glass-panel hover:bg-white/20'}`}
                                style={{ backgroundColor: currentTheme === t ? 'var(--primary-color)' : undefined }}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </header>

                <div className="flex-1 glass-panel p-8 pointer-events-auto overflow-y-auto max-w-6xl mx-auto w-full">
                    <div className="flex items-center gap-2 mb-6 text-lg">
                        {breadcrumbs.length > 1 && (
                            <button onClick={handleBack} className="hover:underline mr-2">
                                ← Back
                            </button>
                        )}
                        {breadcrumbs.join(' / ')}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {currentFolder.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-white/10 transition-colors cursor-pointer text-center"
                                onClick={() => item.type === 'folder' ? handleFolderClick(item) : window.open(item.path, '_blank')}
                            >
                                {getIcon(item)}
                                <span className="text-sm font-medium truncate w-full">{item.name}</span>
                            </div>
                        ))}
                        {currentFolder.length === 0 && (
                            <div className="col-span-full text-center py-12 text-white/50">
                                No media found. Add files to public/media
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
