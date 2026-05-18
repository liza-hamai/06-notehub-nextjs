import axios from "axios";
import type { Note, NoteTag } from "../types/note";

const TOKEN = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

export interface FetchNotesResponse {
    notes: Note[];
    totalPages: number;
}

interface FetchNotesParams {
    search?: string;
    page: number;
    perPage: number;
}

export async function fetchNotes({ search, page, perPage }: FetchNotesParams) {
    const response = await axios.get<FetchNotesResponse>(
        "https://notehub-public.goit.study/api/notes",
        {
            params: { page, perPage, ...(search && { search }) },
            headers: { Authorization: `Bearer ${TOKEN}` },
        }
    );
    return response.data;
}

export async function createNote({ title, content, tag }: { title: string; content: string; tag: NoteTag }) {
    const response = await axios.post<Note>(
        "https://notehub-public.goit.study/api/notes/",
        { title, content, tag },
        { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
    return response.data;
}

export async function deleteNote({ id }: { id: string }) {
    const response = await axios.delete<Note>(
        `https://notehub-public.goit.study/api/notes/${id}`,
        { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
    return response.data;
}

export async function fetchNoteById(id: string) {
    const response = await axios.get<Note>(
        `https://notehub-public.goit.study/api/notes/${id}`,
        { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
    return response.data;
}