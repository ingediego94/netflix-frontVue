export interface Video {
    id: number;
    urlPicture: string;
    urlVideo: string;
    duration: number;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Content {
    id: number;
    title: string;
    genresId: number;
    genreName: string;
    isActive: boolean;
    video: Video;
}
