// Inhalt der App. Neue Lernseite: HTML-Datei in /lernseiten legen und hier eintragen.
window.ILM = {
  bereiche: [
    {
      id: "deen",
      titel: "Deen-Ilm",
      arabisch: "علم الدين",
      untertitel: "Islamisches Wissen",
      farbe: "#1f3fbf",
      serien: [
        {
          id: "ueber-allah",
          nummer: 1,
          titel: "Über Allah",
          beschreibung: "Wer ist Allah, warum verdient nur Er Anbetung, und wie lernt man Ihn durch Seine Namen kennen?",
          teile: [
            { titel: "Allah als Herr der Welten", kurz: "Tawhid ar-Rububiyya: Allah erschafft, besitzt und lenkt alles.", datei: "lernseiten/deen-ueber-allah-1.html", video: "https://www.youtube.com/watch?v=8mQ_Y1dTS3U" },
            { titel: "Warum nur Allah Anbetung verdient", kurz: "Tawhid al-Uluhiyya: Anbetung gehört nur Allah.", datei: "lernseiten/deen-ueber-allah-2.html", video: "https://www.youtube.com/watch?v=8g6g_Z_bNpA" },
            { titel: "Allah kennen: seine Namen und Eigenschaften", kurz: "Tawhid al-Asma wa-s-Sifat: Allah durch Seine Namen kennenlernen.", datei: "lernseiten/deen-ueber-allah-3.html", video: "https://www.youtube.com/watch?v=yFoYpqXPJpY" }
          ]
        },
        {
          id: "sira",
          nummer: 2,
          titel: "Sira des Propheten",
          beschreibung: "Das Leben des Propheten ﷺ. Startet nach Serie 1.",
          teile: []
        }
      ]
    },
    {
      id: "dunya",
      titel: "Dunya-Ilm",
      arabisch: "علم الدنيا",
      untertitel: "Weltliches Wissen",
      farbe: "#0f8f8a",
      serien: [
        {
          id: "gesundheit",
          nummer: 1,
          titel: "Gesundheit",
          beschreibung: "Körper und Kopf gesund halten.",
          teile: [
            { titel: "Stress richtig steuern", kurz: "Stress ist nicht das Problem, fehlende Erholung schon.", datei: "lernseiten/dunya-stress.html", video: "https://www.youtube.com/watch?v=5Gfqgo6SKwY" }
          ]
        }
      ]
    }
  ]
};
