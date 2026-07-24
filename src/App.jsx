import { useMemo, useState } from "react";
import "./App.css";
import { AnimatePresence, motion as m } from "motion/react";

function App() {
  const [page, setPage] = useState(1);
  const [reject, setReject] = useState(false);

  window.addEventListener("click", () => {
    if (page < 6) {
      setPage(page + 1);
    } else {
      setPage(1);
    }
  });

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-yellow-300 p-3 text-center">
      <div className="fixed top-0 w-full bg-white p-2 ">
        <p className="animate-pulse">Touch to Continue 👆</p>
      </div>
      <div className="fixed bottom-0 w-full bg-white p-2">
        <p className="animate-pulse">Touch to Continue 👆</p>
      </div>

      <AnimatePresence mode="wait">
        {page === 1 && (
          <m.p
            key={"page-1"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            Hi!! 👋
          </m.p>
        )}
        {page === 2 && (
          <m.p
            key={"page-2"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            I am sorry i just can think this way to ask u watch the movie
            together 😅
          </m.p>
        )}
        {page === 3 && (
          <m.p
            key={"page-3"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            Alright, maybe this time u will think that i am such a nerdy for
            delivering this, but honestly i cant think anything else 🙁
          </m.p>
        )}
        {page === 4 && (
          <m.p
            key={"page-4"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            Also, u seems mad, i am sorry if i made a mistake, and pls let me
            know if theres something bothering u lately 🙄{" "}
          </m.p>
        )}
        {page === 5 && (
          <m.div
            key={"page-5"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="flex flex-col justify-center items-center gap-3"
          >
            {reject ? (
              <p>Oh i am forget that button is still under maintenance 😛 </p>
            ) : (
              <p>So will u watch a movie together with me? again? </p>
            )}

            <div className="flex w-full gap-3">
              {!reject && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setReject(true);
                  }}
                  className="w-full px-2 py-1 bg-slate-100 rounded-md"
                >
                  No
                </button>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setPage(6);
                }}
                className="w-full px-2 py-1 bg-green-500 rounded-md text-white"
              >
                Yes
              </button>
            </div>
          </m.div>
        )}
        {page === 6 && (
          <m.p
            key={"page-6"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            Letsgooo 🎉
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
