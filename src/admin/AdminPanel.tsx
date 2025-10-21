import React, { useEffect, useState } from "react";
/* eslint-disable @typescript-eslint/no-explicit-any */
type Game = any;
//import { Game } from "../types/game";

export default function AdminPanel() {
    const [games, setGames] = useState<Game[]>([]);
    const [editing, setEditing] = useState<Game | null>(null);
    const [form, setForm] = useState<Partial<Game>>({});

    useEffect(() => {
        const saved = localStorage.getItem("games");
        if (saved) {
            setGames(JSON.parse(saved));
        } else {
            import("../data/games.js").then((mod) => setGames(mod.games));
        }
    }, []);

    const saveGames = (data: Game[]) => {
        setGames(data);
        localStorage.setItem("games", JSON.stringify(data, null, 2));
    };

    const addGame = () => {
        if (!form.titleKey) return;
        const newGame: Game = {
            id: Date.now().toString(),
            titleKey: form.titleKey || "",
            genre: form.genre || "action",
            difficulty: form.difficulty || "medium",
            players: form.players || "1",
            ageRating: form.ageRating || "12+",
            duration: form.duration || "10-20",
            image: form.image || "",
            screenshots: form.screenshots || [],
            controlsKey: form.controlsKey || "",
            description: form.description || "",
            controls: form.controls || "",
        };
        saveGames([...games, newGame]);
        setForm({});
    };

    const deleteGame = (id: string) => {
        saveGames(games.filter((g) => g.id !== id));
    };

    const startEdit = (game: Game) => {
        setEditing(game);
        setForm(game);
    };

    const applyEdit = () => {
        if (!editing) return;
        const updated = games.map((g) =>
            g.id === editing.id ? { ...g, ...form } : g
        );
        saveGames(updated);
        setEditing(null);
        setForm({});
    };

    const exportGames = () => {
        const blob = new Blob([JSON.stringify(games, null, 2)], {
            type: "application/json",
        });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "games_export.json";
        link.click();
    };

    const importGames = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const imported = JSON.parse(reader.result as string) as Game[];
                if (Array.isArray(imported)) {
                    saveGames(imported);
                    alert("Импорт завершён успешно ✅");
                } else {
                    alert("Ошибка: файл не содержит корректный список игр");
                }
            } catch {
                alert("Ошибка чтения файла");
            }
        };
        reader.readAsText(file);
    };

    return (
        <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
            <h1>🎮 Админ-панель</h1>

            {/* форма добавления / редактирования */}
            <div
                style={{
                    display: "grid",
                    gap: 8,
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    marginBottom: 16,
                }}
            >
                <input
                    placeholder="Название (titleKey)"
                    value={form.titleKey || ""}
                    onChange={(e) => setForm({ ...form, titleKey: e.target.value })}
                />
                <input
                    placeholder="Жанр"
                    value={form.genre || ""}
                    onChange={(e) => setForm({ ...form, genre: e.target.value })}
                />
                <input
                    placeholder="Сложность"
                    value={form.difficulty || ""}
                    onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                />
                <input
                    placeholder="Игроки"
                    value={form.players || ""}
                    onChange={(e) => setForm({ ...form, players: e.target.value })}
                />
                <input
                    placeholder="Возраст"
                    value={form.ageRating || ""}
                    onChange={(e) => setForm({ ...form, ageRating: e.target.value })}
                />
                <input
                    placeholder="Длительность"
                    value={form.duration || ""}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                />
                <input
                    placeholder="URL изображения"
                    value={form.image || ""}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
                <textarea
                    placeholder="Описание игры"
                    value={form.description || ""}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
                <textarea
                    placeholder="Управление (описание кнопок)"
                    value={form.controls || ""}
                    onChange={(e) => setForm({ ...form, controls: e.target.value })}
                />
            </div>

            {/* кнопки */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                {!editing && <button onClick={addGame}>➕ Добавить игру</button>}
                {editing && (
                    <>
                        <button onClick={applyEdit}>💾 Сохранить изменения</button>
                        <button onClick={() => setEditing(null)}>❌ Отмена</button>
                    </>
                )}

                <button onClick={exportGames}>📤 Экспорт JSON</button>

                <label style={{ cursor: "pointer" }}>
                    📥 Импорт JSON
                    <input
                        type="file"
                        accept="application/json"
                        style={{ display: "none" }}
                        onChange={importGames}
                    />
                </label>
            </div>

            <h2 style={{ marginTop: 24 }}>📋 Игры</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {games.map((g) => (
                    <div
                        key={g.id}
                        style={{
                            border: "1px solid #ccc",
                            borderRadius: 8,
                            padding: 10,
                            width: 200,
                            position: "relative",
                        }}
                    >
                        {g.image && (
                            <img
                                src={g.image}
                                style={{ width: "100%", height: 100, objectFit: "cover" }}
                            />
                        )}
                        <strong>{g.titleKey}</strong>
                        <p style={{ margin: 0, fontSize: 12 }}>{g.genre}</p>
                        <div style={{ marginTop: 6, display: "flex", gap: 6 }}>
                            <button onClick={() => startEdit(g)}>✏️</button>
                            <button onClick={() => deleteGame(g.id)}>🗑️</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
