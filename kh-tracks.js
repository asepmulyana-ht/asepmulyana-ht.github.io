
/**
 * FEIRA PLAYER
 * Supabase Playlist Configuration
 */

const FEIRA_SUPABASE = {
    url: 'https://ljucpfoiykludpsuwkga.supabase.co',
    bucket: 'npx'
};

// Membuat URL publik Supabase Storage
function feiraStorageURL(path) {
    const baseURL = FEIRA_SUPABASE.url.replace(/\/+$/, '');

    const encodedBucket = encodeURIComponent(
        FEIRA_SUPABASE.bucket
    );

    const encodedPath = path
        .split('/')
        .map(segment => encodeURIComponent(segment))
        .join('/');

    return `${baseURL}/storage/v1/object/public/${encodedBucket}/${encodedPath}`;
}

// Playlist Feira Player
const FeiraTracks = [
    {
        id: 1,
        title: 'Arah Pulang',
        artist: 'NPX',
        album: 'Karatan Hidup',
        year: '2026',
        audioPath: 'kh/arah-pulang.mp3',
        coverPath: 'kh-cover/cover.jpg'
    },
    {
        id: 2,
        title: 'Bosan',
        artist: 'NPX',
        album: 'Karatan Hidup',
        year: '2026',
        audioPath: 'kh/bosan.mp3',
        coverPath: 'kh-cover/cover.jpg'
    },
    {
        id: 3,
        title: 'Karatan',
        artist: 'NPX',
        album: 'Karatan Hidup',
        year: '2026',
        audioPath: 'kh/karatan.mp3',
        coverPath: 'kh-cover/cover.jpg'
    },
    {
        id: 4,
        title: 'Kacang Lupa Kulitnya',
        artist: 'NPX',
        album: 'Karatan Hidup',
        year: '2026',
        audioPath: 'kh/kacang-lupa-kulitnya.mp3',
        coverPath: 'kh-cover/cover.jpg'
    },
    {
        id: 5,
        title: 'Cahaya Rindu',
        artist: 'NPX',
        album: 'Karatan Hidup',
        year: '2026',
        audioPath: 'kh/cahaya-rindu.mp3',
        coverPath: 'kh-cover/cover.jpg'
    },
    {
        id: 6,
        title: 'Dimana Kedamaian',
        artist: 'NPX',
        album: 'Karatan Hidup',
        year: '2026',
        audioPath: 'kh/dimana-kedamaian.mp3',
        coverPath: 'kh-cover/cover.jpg'
    }
    
].map(track => ({
    ...track,
    url: feiraStorageURL(track.audioPath),
    coverURL: feiraStorageURL(track.coverPath),
    duration: 0
}));
