export interface PostType {
    title: string;
    datetime: string;
    info: string;
}

export interface PostWithId extends PostType {
    id: string;
}

export interface PostsLists {
    [id: string]: PostType;
}