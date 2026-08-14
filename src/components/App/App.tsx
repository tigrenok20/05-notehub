import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { fetchNotes } from "../../services/noteService";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import Loader from "../Loader/Loader";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import NoteList from "../NoteList/NoteList";
import Pagination from "../Pagination/Pagination";
import SearchBox from "../SearchBox/SearchBox";
import css from "./App.module.css";
import { Toaster } from "react-hot-toast";

const FIRST_PAGE = 1;
const DEBOUNCE_DELAY_MS = 300;

export default function App() {
  const [currentPage, setCurrentPage] = useState(FIRST_PAGE);
  const [isAdding, setIsAdding] = useState(false);
  const [search, setSearch] = useState<string>("");
  const debounced = useDebouncedCallback((value) => {
    setCurrentPage(FIRST_PAGE);
    setSearch(value);
  }, DEBOUNCE_DELAY_MS);

  const { data, isError, isLoading } = useQuery({
    queryKey: ["notes", search, currentPage],
    queryFn: () => fetchNotes(search, currentPage),
    placeholderData: keepPreviousData,
  });

  const handleOpenModal = () => {
    setIsAdding(true);
  };

  const handleCloseModal = () => {
    setIsAdding(false);
  };

  return (
    <>
      <Toaster />
      <section>
        <div className={css.app}>
          <header className={css.toolbar}>
            <SearchBox onChange={debounced} />
            {!!data?.totalPages && data.totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={data.totalPages}
              />
            )}
            <button className={css.button} onClick={handleOpenModal}>
              Create note +
            </button>
          </header>
          {isLoading && <Loader />}
          {isError && <ErrorMessage />}
          {data && data.notes.length > 0 && <NoteList notes={data.notes} />}
          {isAdding && (
            <Modal onClose={handleCloseModal}>
              <NoteForm onClose={handleCloseModal} />
            </Modal>
          )}
        </div>
      </section>
    </>
  );
}
