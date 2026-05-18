"use client";

import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchNotes } from "../../lib/api";
import NoteList from "../../components/NoteList/NoteList";
import Pagination from "../../components/Pagination/Pagination";
import SearchBox from "../../components/SearchBox/SearchBox";
import Modal from "../../components/Modal/Modal";
import NoteForm from "../../components/NoteForm/NoteForm";
import { useDebouncedCallback } from "use-debounce";
import css from "./NotesPage.module.css";

export default function NotesClient() {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, isLoading, isError } = useQuery({
        queryKey: ["notes", search, page],
        queryFn: () => fetchNotes({ search, page, perPage: 12 }),
        placeholderData: keepPreviousData,
    });

    const updateSearchQuery = useDebouncedCallback((value: string) => {
        setSearch(value);
        setPage(1);
    }, 300);

    return (
        <div className={css.app}>
            <header className={css.toolbar}>
                <SearchBox onChange={updateSearchQuery} />
                {(data?.totalPages ?? 0) > 1 && (
                    <Pagination
                        totalPages={data?.totalPages ?? 0}
                        page={page}
                        setPage={setPage}
                    />
                )}
                <button className={css.button} onClick={() => setIsModalOpen(true)}>
                    Create note +
                </button>
            </header>
            {isLoading && <p>Loading, please wait...</p>}
            {isError && <p>Could not fetch the list of notes.</p>}
            {isModalOpen && (
                <Modal onClose={() => setIsModalOpen(false)}>
                    <NoteForm onClose={() => setIsModalOpen(false)} />
                </Modal>
            )}
            {data?.notes && data.notes.length > 0 && <NoteList notes={data.notes} />}
        </div>
    );
}