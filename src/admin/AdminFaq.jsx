import { useState, useEffect } from "react";

function AdminFaq() {
    document.title = "FAQ Settings | VOID Admin";

    const [domain, setDomain] = useState("");
    const [faqs, setFaqs] = useState([]);
    const [saved, setSaved] = useState([]);
    const [draft, setDraft] = useState({ question: "", answer: "" });
    const [loading, setLoading] = useState(true);
    const [busyId, setBusyId] = useState(null);
    const [message, setMessage] = useState({ type: "", text: "" });

    useEffect(() => {
        fetch("/domain.json")
            .then((response) => response.json())
            .then((data) => setDomain(data.domain_url))
            .catch((error) => {
                console.error(error);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (!domain) return;
        fetch(`${domain}/VOIDMerch/faq.php`)
            .then((response) => response.json())
            .then((data) => {
                setFaqs(data);
                setSaved(data);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [domain]);

    const sendAction = async (payload) => {
        const response = await fetch(`${domain}/VOIDMerch/edit_faq.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(payload),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Request failed.");
        return data;
    };

    const updateField = (id, field, value) => {
        setFaqs((prev) =>
            prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
        );
    };

    const isDirty = (item) => {
        const original = saved.find((s) => s.id === item.id);
        return !!original && (original.question !== item.question || original.answer !== item.answer);
    };

    const resetItem = (id) => {
        const original = saved.find((s) => s.id === id);
        if (original) setFaqs((prev) => prev.map((item) => (item.id === id ? original : item)));
    };

    const saveItem = async (item) => {
        setBusyId(item.id);
        setMessage({ type: "", text: "" });
        try {
            const data = await sendAction({
                action: "update",
                id: item.id,
                question: item.question,
                answer: item.answer,
            });
            const stored = { id: item.id, question: data.question, answer: data.answer };
            setFaqs((prev) => prev.map((i) => (i.id === item.id ? stored : i)));
            setSaved((prev) => prev.map((i) => (i.id === item.id ? stored : i)));
            setMessage({ type: "success", text: "Question saved." });
        } catch (error) {
            setMessage({ type: "error", text: error.message });
        } finally {
            setBusyId(null);
        }
    };

    const deleteItem = async (item) => {
        if (!window.confirm("Delete this question? This can't be undone.")) return;

        setBusyId(item.id);
        setMessage({ type: "", text: "" });
        try {
            await sendAction({ action: "delete", id: item.id });
            setFaqs((prev) => prev.filter((i) => i.id !== item.id));
            setSaved((prev) => prev.filter((i) => i.id !== item.id));
            setMessage({ type: "success", text: "Question deleted." });
        } catch (error) {
            setMessage({ type: "error", text: error.message });
        } finally {
            setBusyId(null);
        }
    };

    const createItem = async () => {
        setBusyId("new");
        setMessage({ type: "", text: "" });
        try {
            const data = await sendAction({
                action: "create",
                question: draft.question,
                answer: draft.answer,
            });
            const created = { id: data.id, question: data.question, answer: data.answer };
            setFaqs((prev) => [...prev, created]);
            setSaved((prev) => [...prev, created]);
            setDraft({ question: "", answer: "" });
            setMessage({ type: "success", text: "Question added." });
        } catch (error) {
            setMessage({ type: "error", text: error.message });
        } finally {
            setBusyId(null);
        }
    };

    const draftValid = draft.question.trim() !== "" && draft.answer.trim() !== "";

    return (
        <section className="py-4">
            <div className="container">
                <h1 className="void-black">FAQ Settings</h1>
                <p className="void-black">Edit the FAQ section in the Contact page.</p>

                {message.text && (
                    <p className={message.type === "error" ? "text-danger" : "text-success"}>
                        {message.text}
                    </p>
                )}

                {loading && <p className="void-black">Loading...</p>}

                {!loading && faqs.length === 0 && (
                    <p className="void-black">No questions yet.</p>
                )}

                <hr className="void-black my-2" />

                {faqs.map((item,index) => {
                    const dirty = isDirty(item);
                    const busy = busyId === item.id;

                    return (
                        <div key={item.id}>
                            <div className="mb-4">
                                <label className="void-black d-block" htmlFor={`question-${item.id}`}>
                                    Question {index + 1}
                                </label>
                                <input
                                    id={`question-${item.id}`}
                                    type="text"
                                    className="form-control mb-2"
                                    value={item.question ?? ""}
                                    disabled={busy}
                                    onChange={(e) => updateField(item.id, "question", e.target.value)}
                                />

                                <label className="void-black d-block" htmlFor={`answer-${item.id}`}>
                                    Answer
                                </label>
                                <textarea
                                    id={`answer-${item.id}`}
                                    className="form-control mb-2"
                                    rows={4}
                                    value={item.answer ?? ""}
                                    disabled={busy}
                                    onChange={(e) => updateField(item.id, "answer", e.target.value)}
                                    style={{ height: "75px" }}
                                />

                                <button
                                    className="black-button me-2"
                                    disabled={!dirty || busy}
                                    onClick={() => saveItem(item)}
                                >
                                    {busy ? "Saving..." : "Save"}
                                </button>
                                <button
                                    className="black-button me-2"
                                    disabled={!dirty || busy}
                                    onClick={() => resetItem(item.id)}
                                >
                                    Reset
                                </button>
                                <button
                                    className="black-button"
                                    disabled={busy}
                                    onClick={() => deleteItem(item)}
                                >
                                    Delete
                                </button>
                                {dirty && <span className="void-black ms-2">Unsaved changes</span>}
                            </div>
                            <hr className="void-black my-2" />
                        </div>
                    );
                })}

                <h4 className="void-black">Add a question</h4>
                <label className="void-black d-block" htmlFor="new-question">Question</label>
                <input
                    id="new-question"
                    type="text"
                    className="form-control mb-2"
                    value={draft.question}
                    disabled={busyId === "new"}
                    onChange={(e) => setDraft((d) => ({ ...d, question: e.target.value }))}
                />
                <label className="void-black d-block" htmlFor="new-answer">Answer</label>
                <textarea
                    id="new-answer"
                    className="form-control mb-2"
                    rows={4}
                    value={draft.answer}
                    disabled={busyId === "new"}
                    onChange={(e) => setDraft((d) => ({ ...d, answer: e.target.value }))}
                    style={{ height: "75px" }}
                />
                <button
                    className="black-button"
                    disabled={!draftValid || busyId === "new"}
                    onClick={createItem}
                >
                    {busyId === "new" ? "Adding..." : "Add question"}
                </button>
            </div>
        </section>
    );
}

export default AdminFaq