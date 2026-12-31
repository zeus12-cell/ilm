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
          beschreibung: "Das Leben des Propheten ﷺ von der Geburt bis zu seinem Tod, in 29 Teilen nach der Vortragsreihe von Amen Dali.",
          teile: [
            { titel: "Warum wir die Sira lernen, und wie sie beginnt", kurz: "Warum das Prophetenleben zählt, seine Abstammung, seine Namen und das Jahr des Elefanten.", datei: "lernseiten/deen-sira-01.html", video: "https://www.youtube.com/watch?v=NQ49Jzbcrmg" },
            { titel: "Kindheit: Halima, die Öffnung der Brust und der Mönch Bahira", kurz: "Waise mit sechs, die Amme Halima, die Brustöffnung und die Reise nach Syrien mit zwölf.", datei: "lernseiten/deen-sira-02.html", video: "https://www.youtube.com/watch?v=cO7hCA9PKeY" },
            { titel: "Die Zeit vor dem Prophetentum: Khadija, die Kaaba und vierzig Jahre Vertrauen", kurz: "Heirat mit Khadija, der Bund der Tugendhaften, der Schwarze Stein und warum er erst mit 40 Prophet wurde.", datei: "lernseiten/deen-sira-03.html", video: "https://www.youtube.com/watch?v=mG8-4Hz83sU" },
            { titel: "Der Beginn der Offenbarung: «Lies!» und die ersten Muslime", kurz: "Die Höhle Hira, Khadija und Waraqa, der geheime Ruf, der Berg Safa und die Frage nach dem Leid.", datei: "lernseiten/deen-sira-04.html", video: "https://www.youtube.com/watch?v=4oJ63X4z3q8" },
            { titel: "Wunder, Widerstand und die Auswanderung nach Abessinien", kurz: "Die Spaltung des Mondes, Utbas Angebot, die Flucht zum Negus und Dschafars Rede.", datei: "lernseiten/deen-sira-05.html", video: "https://www.youtube.com/watch?v=23n8Vf5q6J4" },
            { titel: "Hamza und Umar, der Boykott und das Jahr der Trauer", kurz: "Zwei starke Männer werden Muslime, drei Jahre Hunger im Tal, dann sterben Abu Talib und Khadija.", datei: "lernseiten/deen-sira-06.html", video: "https://www.youtube.com/watch?v=QOPjrrGEKeo" },
            { titel: "Die Ehe mit Aischa, Teil 1: Was die Quellen sagen", kurz: "Der Ehevertrag mit Aischa im zehnten Jahr, die Frage nach ihrem Alter und zwei Arten von Kritik.", datei: "lernseiten/deen-sira-07.html", video: "https://www.youtube.com/watch?v=r43slvWlMI0" },
            { titel: "Die Ehe mit Aischa, Teil 2: Sauda, eine Gelehrte und eine glückliche Ehe", kurz: "Warum diese Ehe? Der Traum, der Vorschlag von Khaula, die Heirat mit Sauda und Aischa als grosse Gelehrte.", datei: "lernseiten/deen-sira-08.html", video: "https://www.youtube.com/watch?v=dZmf64wPB1A" },
            { titel: "Taif, die Dschinn und die Himmelsreise", kurz: "Steine in Taif, der Engel der Berge, die Dschinn hören zu, die ersten Muslime aus Yathrib und die Nachtreise.", datei: "lernseiten/deen-sira-09.html", video: "https://www.youtube.com/watch?v=EhlJBND51tY" },
            { titel: "Die Treueide von Aqaba und der Plan, den Propheten zu töten", kurz: "Musab lehrt in Yathrib den Koran, 70 Muslime schwören dem Propheten Schutz, die Gefährten wandern aus.", datei: "lernseiten/deen-sira-10.html", video: "https://www.youtube.com/watch?v=uHEx6coPHfM" },
            { titel: "Die Auswanderung: die Höhle, Suraqa und die Ankunft in Quba", kurz: "Der Prophet und Abu Bakr verstecken sich drei Nächte in einer Höhle, ziehen durch die Wüste und bauen in Quba die erste Moschee.", datei: "lernseiten/deen-sira-11.html", video: "https://www.youtube.com/watch?v=n1YHygJAe4w" },
            { titel: "Die ersten Monate in Medina: Moschee, Gebetsruf und Bruderschaft", kurz: "Der Prophet baut die Moschee, Abdullah ibn Salam nimmt den Islam an, der Gebetsruf wird eingeführt und Auswanderer und Helfer werden Brüder.", datei: "lernseiten/deen-sira-12.html", video: "https://www.youtube.com/watch?v=70yvRHN2QH4" },
            { titel: "Die Schlacht von Badr: der Tag der Unterscheidung", kurz: "Rund 300 Muslime besiegen bei Badr ein Heer von 1000 Mekkanern. Danach geht es um Gefangene, Beute, Hatib und den Stamm Qainuqa.", datei: "lernseiten/deen-sira-13.html", video: "https://www.youtube.com/watch?v=WOl9SPV2KmM" },
            { titel: "Die Schlacht von Uhud: als die Bogenschützen den Hügel verliessen", kurz: "Ein Jahr nach Badr greifen 3000 Mekkaner an. Die Muslime siegen zuerst, dann verlassen die Bogenschützen ihren Posten, und Hamza fällt.", datei: "lernseiten/deen-sira-14.html", video: "https://www.youtube.com/watch?v=O9QBbAG6DlQ" },
            { titel: "Nach Uhud: Hamra al-Asad, Zainab bint Dschahsch und das Alkoholverbot", kurz: "Am Tag nach Uhud ziehen die erschöpften Gefährten noch einmal aus. Dann geht es um das Ende der Adoption, die Ehe mit Zainab, das Kopftuch und das Alkoholverbot.", datei: "lernseiten/deen-sira-15.html", video: "https://www.youtube.com/watch?v=JLnbafyU_Hs" },
            { titel: "Banu al-Mustaliq und die Verleumdung von Aischa", kurz: "Nach einem schnellen Sieg heiratet der Prophet Dschuwairiya. Die Heuchler versuchen, die Muslime von innen zu spalten, und verbreiten eine Lüge über Aischa.", datei: "lernseiten/deen-sira-16.html", video: "https://www.youtube.com/watch?v=ZRmGTU43-Yk" },
            { titel: "Die Grabenschlacht und die Banu Quraiza", kurz: "Die vereinten Stämme belagern Medina, doch ein Graben hält sie auf, bis ein Sturm sie vertreibt. Danach geht der Prophet gegen die Banu Quraiza vor.", datei: "lernseiten/deen-sira-17.html", video: "https://www.youtube.com/watch?v=7T__RTdDo-4" },
            { titel: "Der Vertrag von Hudaibiya: Frieden mit harten Bedingungen", kurz: "Die Muslime wollen pilgern, werden aber vor Mekka aufgehalten. Der Prophet schliesst einen Frieden, der zuerst wie eine Niederlage aussieht.", datei: "lernseiten/deen-sira-18.html", video: "https://www.youtube.com/watch?v=RW3-SPnZwdI" },
            { titel: "Briefe an Kaiser und Könige: Heraklius fragt Abu Sufyan", kurz: "Der Frieden gibt dem Propheten Zeit. Er schreibt an die Herrscher von Rom, Persien, Abessinien und Ägypten. Heraklius prüft ihn mit klugen Fragen.", datei: "lernseiten/deen-sira-19.html", video: "https://www.youtube.com/watch?v=Sdby3Plplu0" },
            { titel: "Khaibar, Abu Huraira und das vergiftete Schaf", kurz: "Im Jahr 7 nehmen die Muslime die Festungen von Khaibar ein. Abu Huraira kommt zum Propheten, und eine Frau versucht, ihn zu vergiften.", datei: "lernseiten/deen-sira-20.html", video: "https://www.youtube.com/watch?v=nB4M6K8uREI" },
            { titel: "Verbände an den Füssen, das Kamel von Dschabir und die Schlacht von Muta", kurz: "Ein Zug mit wunden Füssen, das Gebet bei Gefahr, ein Kamelkauf mit Herz und eine Schlacht gegen ein riesiges römisches Heer.", datei: "lernseiten/deen-sira-21.html", video: "https://www.youtube.com/watch?v=A4OaX7NKAQs" },
            { titel: "Der Vertragsbruch und die Frage, wer ein Ungläubiger ist", kurz: "Verbündete der Quraisch überfallen Verbündete der Muslime. Der Frieden von Hudaibiya ist gebrochen. Am Fall von Hatib warnt der Sprecher davor, Muslime vorschnell zu Ungläubigen zu erklären.", datei: "lernseiten/deen-sira-22.html", video: "https://www.youtube.com/watch?v=PkgT7NaR6z0" },
            { titel: "Die Einnahme von Mekka", kurz: "Der Prophet zieht ohne Kampf in Mekka ein, zerstört die Götzen an der Kaaba und lässt seine früheren Feinde in Frieden. An zwei Geschichten zeigt sich seine Gerechtigkeit.", datei: "lernseiten/deen-sira-23.html", video: "https://www.youtube.com/watch?v=maj03oGRswg" },
            { titel: "Die Schlacht von Hunain", kurz: "Die Muslime ziehen mit 12 000 Mann gegen die Hawazin und Thaqif, vertrauen auf ihre Zahl und fliehen fast. Danach verteilt der Prophet die Beute und tröstet die Ansar mit Worten, die sie zum Weinen bringen.", datei: "lernseiten/deen-sira-24.html", video: "https://www.youtube.com/watch?v=b2kEpe1lgj8" },
            { titel: "Der Feldzug nach Tabuk", kurz: "Mitten im Sommer und in einer Dürre zieht der Prophet mit 30 000 Mann gegen die Römer. Es kommt zu keinem Kampf, aber der Weg entlarvt die Heuchler. Vorher: Ereignisse aus dem Jahr 8.", datei: "lernseiten/deen-sira-25.html", video: "https://www.youtube.com/watch?v=PnY3o7vHLUA" },
            { titel: "Tabuk, Teil 2: Die Moschee der Spaltung und Kab ibn Malik", kurz: "Auf dem Rückweg von Tabuk: der Ort der Thamud, ein Mordanschlag, die Moschee der Heuchler und die Geschichte von Kab ibn Malik, der die Wahrheit sagte und 50 Tage auf Vergebung wartete.", datei: "lernseiten/deen-sira-26.html", video: "https://www.youtube.com/watch?v=yhsHQd7Uxa4" },
            { titel: "Das Jahr der Delegationen", kurz: "Im Jahr 9 kommen die Stämme Arabiens zum Propheten. Urwa stirbt als Rufer zum Islam, der Anführer der Heuchler stirbt, Abu Bakr leitet die Pilgerfahrt, und ein Hadith über Frauen an der Staatsspitze wird erklärt.", datei: "lernseiten/deen-sira-27.html", video: "https://www.youtube.com/watch?v=SRfDhrnaswg" },
            { titel: "Die Abschiedspilgerfahrt", kurz: "Im Jahr 10 pilgert der Prophet zum einzigen Mal. Am Tag von Arafat hält er seine Abschiedspredigt über Leben, Besitz, Frauen, Koran und Sunna. Danach treten Lügenpropheten auf.", datei: "lernseiten/deen-sira-28.html", video: "https://www.youtube.com/watch?v=gxAEr3nNpwo" },
            { titel: "Der Tod des Propheten", kurz: "Die letzten Wochen des Propheten: seine Krankheit, die letzte Ansprache, Abu Bakr als Vorbeter, Fatima, seine letzten Worte und wie Abu Bakr die Gemeinschaft nach seinem Tod festhielt.", datei: "lernseiten/deen-sira-29.html", video: "https://www.youtube.com/watch?v=6IqnZ0gXVoI" }
          ]
        },
        {
          id: "tafsir",
          nummer: 3,
          titel: "Tafsir des Quran",
          beschreibung: "Eine Reise durch den Quran: jedes der 30 Dschuz einfach erklärt, nach der Vortragsreihe von Amen Dali.",
          teile: [
            { titel: "Al-Fatiha und der Beginn von al-Baqara", kurz: "Dschuz 1: Zuflucht und Basmala, die Mutter des Buches, Gläubige und Heuchler, Adam, die Kinder Israels, die Kuh und der Bau der Kaaba.", datei: "lernseiten/deen-tafsir-01.html", video: "https://www.youtube.com/watch?v=5-DqXgKFuKA" },
            { titel: "Gebote für die Gemeinschaft: Gebet, Fasten, Pilgerfahrt", kurz: "Dschuz 2: Harut und Marut, die neue Gebetsrichtung, Geduld, Ramadan, die Pilgerfahrt und die Geschichte von Dawud und Dschalut.", datei: "lernseiten/deen-tafsir-02.html", video: "https://www.youtube.com/watch?v=KRCtHrBxAXs" },
            { titel: "Der Thronvers, die Spende und die Familie Imran", kurz: "Dschuz 3: Ayat al-Kursi, drei Geschichten über Leben und Tod, Gleichnisse zur Spende, das Zinsverbot und der Anfang von Al Imran.", datei: "lernseiten/deen-tafsir-03.html", video: "https://www.youtube.com/watch?v=DlPd06doNKo" },
            { titel: "Uhud, Vergebung und die Rechte in der Familie", kurz: "Dschuz 4: Das erste Gotteshaus, die Lehren aus der Schlacht von Uhud, Wettlauf zur Vergebung und der Beginn von an-Nisa mit Erbrecht und Ehe.", datei: "lernseiten/deen-tafsir-04.html", video: "https://www.youtube.com/watch?v=4H3f2vQsUes" },
            { titel: "An-Nisa: Ehe, Gerechtigkeit und ehrliches Herz", kurz: "Dschuz 5: Verantwortung in der Ehe, der schwierige Vers 34, Rechte des Nachbarn, Vergebung, Gehorsam, Gebet bei Gefahr und die Zeichen der Heuchler.", datei: "lernseiten/deen-tafsir-05.html", video: "https://www.youtube.com/watch?v=zDZqqH1Rosg" },
            { titel: "Al-Maida: die vollendete Religion", kurz: "Dschuz 6: Isa wurde nicht gekreuzigt, der Islam ist vollendet, dazu Speisen, die Waschung und die Geschichte der zwei Söhne Adams.", datei: "lernseiten/deen-tafsir-06.html", video: "https://www.youtube.com/watch?v=7CXTBgJIpTk" },
            { titel: "Al-Anam: Wer verdient die Anbetung?", kurz: "Dschuz 7: das Verbot des Alkohols, der Tisch vom Himmel, das Ende von al-Maida und Ibrahims Beweis gegen die Götzen.", datei: "lernseiten/deen-tafsir-07.html", video: "https://www.youtube.com/watch?v=qX06oYPvprc" },
            { titel: "Al-Araf: der gerade Weg und die Höhen", kurz: "Dschuz 8: zehn Gebote, der Streit mit Iblis, das Kleid der Gottesfurcht, die Leute auf den Höhen und fünf Propheten.", datei: "lernseiten/deen-tafsir-08.html", video: "https://www.youtube.com/watch?v=GtUPjrN4rDc" },
            { titel: "Musa, Pharao und das Kalb", kurz: "Dschuz 9: die Zauberer glauben, Musa spricht mit Allah, das goldene Kalb, die Sabbat-Fischer und die Grundlage guten Charakters.", datei: "lernseiten/deen-tafsir-09.html", video: "https://www.youtube.com/watch?v=YOFVLXfM2v4" },
            { titel: "Von Badr bis Tabuk", kurz: "Dschuz 10: die erste Schlacht bei Badr, der Umgang mit Beute und Gefangenen und die Prüfung vor dem Zug nach Tabuk.", datei: "lernseiten/deen-tafsir-10.html", video: "https://www.youtube.com/watch?v=-knJIGibeeY" },
            { titel: "Drei ehrliche Männer und ein gerettetes Volk", kurz: "Dschuz 11: die Reue von Kab ibn Malik, der Weg der Gefährten und Sure Yunus mit ihren Antworten auf Zweifel.", datei: "lernseiten/deen-tafsir-11.html", video: "https://www.youtube.com/watch?v=kJqVDBu9jbQ" },
            { titel: "Nuh, Ibrahim und Yusuf im Brunnen", kurz: "Dschuz 12: die Arche von Nuh, Ibrahims Gäste, das Gebet als Waschmaschine und die schönste Geschichte bis zum Gefängnis.", datei: "lernseiten/deen-tafsir-12.html", video: "https://www.youtube.com/watch?v=Q4GPaGPICtY" },
            { titel: "Yusuf verzeiht, Hadschar vertraut", kurz: "Dschuz 13: Yusufs Weg vom Gefängnis zum Schatzmeister, der Donner, der gute Baum und Ibrahims Familie in der Wüste.", datei: "lernseiten/deen-tafsir-13.html", video: "https://www.youtube.com/watch?v=sl9TqwGLfIY" },
            { titel: "An-Nahl: die Sure der Gaben", kurz: "Dschuz 14: al-Hidschr und die Häuser im Fels, Allahs Gaben in an-Nahl, die Würde der Frau und wie man andere einlädt.", datei: "lernseiten/deen-tafsir-14.html", video: "https://www.youtube.com/watch?v=tks8j4o-o8c" },
            { titel: "Die Nachtreise und die Höhle", kurz: "Dschuz 15: die Reise nach Jerusalem, Güte zu den Eltern, der Quran als Heilung und die jungen Männer in der Höhle.", datei: "lernseiten/deen-tafsir-15.html", video: "https://www.youtube.com/watch?v=z2nZ_62HwS4" },
            { titel: "Musa lernt, Maryam vertraut", kurz: "Dschuz 16: Musa und al-Khidr, Dhul-Qarnain, die Geburt von Isa und Musas erstes Gespräch mit Allah.", datei: "lernseiten/deen-tafsir-16.html", video: "https://www.youtube.com/watch?v=2Q5dMx0aC7w" },
            { titel: "Die Propheten und die Pilgerfahrt", kurz: "Dschuz 17: warum es nur einen Gott geben kann, Ibrahim im Feuer, Ayyub und Yunus in der Not und der Sinn der Pilgerfahrt.", datei: "lernseiten/deen-tafsir-17.html", video: "https://www.youtube.com/watch?v=gXPybc0VAQ0" },
            { titel: "An-Nur: Licht und gute Sitten", kurz: "Dschuz 18: die Eigenschaften der Gläubigen, die Lüge gegen Aischa, Regeln für Haus und Blick und der Lichtvers.", datei: "lernseiten/deen-tafsir-18.html", video: "https://www.youtube.com/watch?v=bl0FXTBst2Q" },
            { titel: "Diener des Barmherzigen und eine kluge Ameise", kurz: "Dschuz 19: Quran in kleinen Schritten, Reue, die Sünden in Gutes verwandelt, Musa am Meer, Sulaiman und die Königin von Saba.", datei: "lernseiten/deen-tafsir-19.html", video: "https://www.youtube.com/watch?v=B8lNswFeJQM" },
            { titel: "Musas Mutter, Qarun und das Netz der Spinne", kurz: "Dschuz 20: fünf Fragen über Allah, eine Mutter mit grossem Vertrauen, der reiche Qarun und Prüfungen im Glauben.", datei: "lernseiten/deen-tafsir-20.html", video: "https://www.youtube.com/watch?v=wT_LZEn7W70" },
            { titel: "Die Römer und die Ratschläge von Luqman", kurz: "Dschuz 21: eine Vorhersage, die eintraf, Liebe in der Ehe, Luqmans Rat an seinen Sohn und Gebete in der Nacht.", datei: "lernseiten/deen-tafsir-21.html", video: "https://www.youtube.com/watch?v=XgIOzZh8x2A" },
            { titel: "Der Graben, das anvertraute Gut und der Dank", kurz: "Dschuz 22: die Grabenschlacht, die Familie des Propheten, Dank durch Taten und Lebensregeln aus Sure Fatir.", datei: "lernseiten/deen-tafsir-22.html", video: "https://www.youtube.com/watch?v=1Lg1AY1liRI" },
            { titel: "Ya-Sin und die Prüfungen der Propheten", kurz: "Dschuz 23: Mythen über Ya-Sin, der Mann aus der Stadt, freier Wille und die Prüfungen von Ibrahim, Dawud, Sulaiman und Ayyub.", datei: "lernseiten/deen-tafsir-23.html", video: "https://www.youtube.com/watch?v=lY4y5HeREw0" },
            { titel: "Verliert nicht die Hoffnung", kurz: "Dschuz 24: direkt zu Allah beten, der Weg vom Hören zum Tun, Hoffnung auf Vergebung und der mutige Mann bei Pharao.", datei: "lernseiten/deen-tafsir-24.html", video: "https://www.youtube.com/watch?v=k1iLpjM-RQ0" },
            { titel: "Beraten, Begleiter und die Welt als Schmuck", kurz: "Dschuz 25: Beratung als Grundregel, wie Offenbarung kommt, der unsichtbare Begleiter und gute Freunde.", datei: "lernseiten/deen-tafsir-25.html", video: "https://www.youtube.com/watch?v=X2vLruJEg0o" },
            { titel: "Der klare Sieg und die Sure des Benehmens", kurz: "Dschuz 26: gut zu den Eltern sein, Frieden als Sieg, Regeln gegen Lästern und Spott und drei Stufen der Religion.", datei: "lernseiten/deen-tafsir-26.html", video: "https://www.youtube.com/watch?v=Qf0277fcEHo" },
            { titel: "Näher als deine Halsschlagader", kurz: "Dschuz 27: der Tod und die zwei Schreiber, der Sinn des Lebens, die Himmelsreise, Gaben und das Licht am Jüngsten Tag.", datei: "lernseiten/deen-tafsir-27.html", video: "https://www.youtube.com/watch?v=VpMpZO-1xqU" },
            { titel: "Eine Frau klagt, und Allah hört sie", kurz: "Dschuz 28: neun kurze Suren aus Medina über Gespräche, Güte, Heuchler, das Freitagsgebet, Scheidung und Familie.", datei: "lernseiten/deen-tafsir-28.html", video: "https://www.youtube.com/watch?v=xIoRAllHtPY" },
            { titel: "Wer von euch handelt am besten?", kurz: "Dschuz 29: elf Suren über den Sinn der Prüfung, den Charakter des Propheten, Nuh, die Dschinn und das Gebet in der Nacht.", datei: "lernseiten/deen-tafsir-29.html", video: "https://www.youtube.com/watch?v=QX2tjjN5L6U" },
            { titel: "Kurze Suren, grosse Fragen", kurz: "Dschuz 30: 37 kurze Suren über den Jüngsten Tag, ehrliches Mass, die ruhige Seele und die Erleichterung in der Not.", datei: "lernseiten/deen-tafsir-30.html", video: "https://www.youtube.com/watch?v=33UH1oPyqE4" }
          ]
        },
        {
          id: "erfolg",
          nummer: 4,
          titel: "10 Wege zum Erfolg",
          beschreibung: "Was macht ein Leben wirklich erfolgreich? Eine Einführung und zehn Tipps, nach der Vortragsreihe von Ustadh Abdulrahman Hassan (AMAU).",
          teile: [
            { titel: "Was ist wirklicher Erfolg?", kurz: "Einführung: Uthman ist so in Gedanken, dass er einen Gruss überhört. Ihn beschäftigt die Frage, wie man gerettet wird.", datei: "lernseiten/deen-erfolg-01.html", video: "https://www.youtube.com/watch?v=yllfvu7ZpFs" },
            { titel: "Tipp 1: Bete nur Allah an", kurz: "Tauhid ist die Grundlage von allem. Er rettet auf zwei Arten: vor dem Eintritt in die Hölle oder vor dem ewigen Bleiben darin.", datei: "lernseiten/deen-erfolg-02.html", video: "https://www.youtube.com/watch?v=2s90J6oOn78" },
            { titel: "Tipp 2: Folge dem Weg des Propheten ﷺ", kurz: "Die Sunna ist wie die Arche von Nuh: Wer einsteigt, wird gerettet. Dafür brauchst du Wissen.", datei: "lernseiten/deen-erfolg-03.html", video: "https://www.youtube.com/watch?v=SS4a0kpSMJQ" },
            { titel: "Tipp 3: Die Furcht, die dich schützt", kurz: "Ehrfurcht vor Allah und Taqwa: was sie bedeuten, wie man sie bekommt und warum Hoffnung und Liebe dazugehören.", datei: "lernseiten/deen-erfolg-04.html", video: "https://www.youtube.com/watch?v=uvclm373MKA" },
            { titel: "Tipp 4: Hüte deine Zunge", kurz: "Ein Satz kann dich retten oder ruinieren. Sag Gutes oder schweig, denn der ganze Körper folgt der Zunge.", datei: "lernseiten/deen-erfolg-05.html", video: "https://www.youtube.com/watch?v=gDvvJ8nnDuM" },
            { titel: "Tipp 5: Lauf vor der Fitna weg", kurz: "Bei Unfällen laufen alle hin. Bei Versuchungen sollst du weglaufen, auch wenn sie heute in deiner Hosentasche stecken.", datei: "lernseiten/deen-erfolg-06.html", video: "https://www.youtube.com/watch?v=RAWNzceRUd0" },
            { titel: "Tipp 6: Bitte Allah um alles", kurz: "Dua ist der Schlüssel zu allem Guten. Nuh, Lut und Yunus baten um Rettung und bekamen sie. Dazu ein Bittgebet vor dem Schlafen.", datei: "lernseiten/deen-erfolg-07.html", video: "https://www.youtube.com/watch?v=rdzDlP56c-w" },
            { titel: "Tipp 7: Kehr immer wieder um", kurz: "Tauba und Istighfar: Wie kann jemand untergehen, der die Rettung bei sich hat? Der Prophet ﷺ bat täglich um Vergebung.", datei: "lernseiten/deen-erfolg-08.html", video: "https://www.youtube.com/watch?v=XV0iWQguZp8" },
            { titel: "Tipp 8: Sei nicht von dir selbst eingenommen", kurz: "Selbstgefälligkeit macht gute Taten kaputt. Umar und Abu Bakr waren sich nie zu sicher, und der Prophet ﷺ nahm Kritik an.", datei: "lernseiten/deen-erfolg-09.html", video: "https://www.youtube.com/watch?v=eNKnSX2Bgcg" },
            { titel: "Tipp 9: Denk an den grossen Tag", kurz: "Wer an die Abrechnung denkt, bereitet sich vor. Drei Suren zeigen, woran sich die Geretteten erinnern.", datei: "lernseiten/deen-erfolg-10.html", video: "https://www.youtube.com/watch?v=u6MeVQbV_YQ" },
            { titel: "Tipp 10: Ruf zum Guten, halt Schlechtes auf", kurz: "Wir sitzen alle im selben Boot. Wer zusieht, wie jemand ein Loch bohrt, geht mit unter.", datei: "lernseiten/deen-erfolg-11.html", video: "https://www.youtube.com/watch?v=aljiZAu10SU" }
          ]
        },
        {
          id: "namen",
          nummer: 5,
          titel: "Die Namen Allahs",
          beschreibung: "Allahs schönste Namen einzeln erklärt und was sie für dein Leben bedeuten, nach den Vorträgen von Amen Dali.",
          gruppen: [
            {
              id: "grundlagen",
              nummer: 1,
              titel: "Einführung und Grundlagen",
              beschreibung: "Warum wir Allahs Namen lernen, wie viele es sind und wie man Ihn damit anbetet.",
              teile: [
                { titel: "Warum wir Allahs Namen lernen", kurz: "Das wichtigste Wissen überhaupt, drei Stufen des Kennens, die Zahl 99 und Regeln, woher die Namen kommen.", datei: "lernseiten/deen-namen-01.html", video: "https://www.youtube.com/watch?v=qU5d3VA32cw" },
                { titel: "Wen brauchst du jede Sekunde?", kurz: "Neuer Kurs, neuer Anfang: Warum das Wissen über Allah das wichtigste ist und was es heisst, 99 Namen zu «erfassen».", datei: "lernseiten/deen-namen-21.html", video: "https://www.youtube.com/watch?v=WrW5-kNaIU0" },
                { titel: "Der Lobenswürdige und der Dankbare", kurz: "Warum wir Allah auch in schweren Zeiten loben, und warum Er Sich für kleine gute Taten gross bedankt.", datei: "lernseiten/deen-namen-54.html", video: "https://www.youtube.com/watch?v=_nxNz6QdpN4" },
                { titel: "Licht, Reinheit und Wahrheit", kurz: "An-Nur, Al-Hayiyy, At-Tayyib und Al-Haqq: Was der Lichtvers über dein Herz sagt und warum erhobene Hände nicht leer bleiben.", datei: "lernseiten/deen-namen-55.html", video: "https://www.youtube.com/watch?v=2d0J68dfSYw" },
                { titel: "Der Erste und der Letzte", kurz: "Allah lebt und stirbt nie. Er war vor allem und bleibt nach allem. Und wer ist der Erste, an den du bei Sorgen denkst?", datei: "lernseiten/deen-namen-56.html", video: "https://www.youtube.com/watch?v=4WnPLO9yBgQ" },
                { titel: "Der dir Frieden und Schutz gibt", kurz: "Sechs Namen für unruhige Zeiten: vom ersten Bus in der Kette bis zum Satz «Bewahre Allah, dann bewahrt Er dich».", datei: "lernseiten/deen-namen-57.html", video: "https://www.youtube.com/watch?v=3C0cpOo3LkA" },
                { titel: "Allah genügt: Helfer, Sachwalter, Bürge", kurz: "Eine Geldsumme im schwimmenden Holz, ein Prophet im Feuer und die Frage, warum Hilfe manchmal spät kommt.", datei: "lernseiten/deen-namen-58.html", video: "https://www.youtube.com/watch?v=aEo8r13hiQw" },
                { titel: "Allah mit Seinen Namen anbeten", kurz: "Nach dem Ramadan braucht das Herz eine neue Aufgabe. Die schönste: Allah durch Seine Namen kennenlernen.", datei: "lernseiten/deen-namen-47.html", video: "https://www.youtube.com/watch?v=uwRz5b4hH4A" },
                { titel: "Der gewaltigste Name Allahs", kurz: "Ein Name, mit dem Bitten erhört werden. Welcher ist es? Drei Antworten und ein guter Rat.", datei: "lernseiten/deen-namen-48.html", video: "https://www.youtube.com/watch?v=nRjIM4rz7lo" }
              ]
            },
            {
              id: "der-eine",
              nummer: 2,
              titel: "Der eine Herr und König",
              beschreibung: "Allah, Al-Wahid, Ar-Rabb, Al-Malik, As-Samad, der Erste und der Letzte.",
              teile: [
                { titel: "Allah: der Name, der alles umfasst", kurz: "Woher das Wort Allah kommt, was «Allahumma» heisst und welcher Name der gewaltigste ist.", datei: "lernseiten/deen-namen-02.html", video: "https://www.youtube.com/watch?v=L2sisd0PlBw" },
                { titel: "Der Eine, der Einzige, der Einmalige", kurz: "Al-Wahid, Al-Ahad und Al-Witr: drei ähnliche Namen, ihre feinen Unterschiede und was sie für dein Herz bedeuten.", datei: "lernseiten/deen-namen-03.html", video: "https://www.youtube.com/watch?v=HylEZTWZ_qw" },
                { titel: "Der Eine, der Einzige, der Einmalige", kurz: "Was der Name Allah bedeutet, wie drei ähnliche Namen sich unterscheiden und warum Tauhid auch heisst, den Müll rauszubringen.", datei: "lernseiten/deen-namen-28.html", video: "https://www.youtube.com/watch?v=qIWoj5hUwWE" },
                { titel: "Ar-Rabb: der Herr, der dich erzieht", kurz: "Warum fast alle Propheten mit «mein Herr» beten, das beste Bittgebet um Vergebung und zwei Arten der Fürsorge.", datei: "lernseiten/deen-namen-04.html", video: "https://www.youtube.com/watch?v=_bg2gHuCiVM" },
                { titel: "Der König, dem alles gehört", kurz: "Al-Malik, Al-Maalik, Al-Maliek und As-Sayyid: König, Besitzer und Gebieter, und was das für deinen Gehorsam heisst.", datei: "lernseiten/deen-namen-05.html", video: "https://www.youtube.com/watch?v=CMMd9X82Img" },
                { titel: "As-Samad: Alle brauchen Ihn, Er braucht niemanden", kurz: "Ein Name, der nur einmal im Koran steht, und eine kurze Sure, die so viel wert ist wie ein Drittel des Korans.", datei: "lernseiten/deen-namen-59.html", video: "https://www.youtube.com/watch?v=dGbEs4e1C7Q" },
                { titel: "Der Erste und der Letzte: An wen denkst du zuerst?", kurz: "Vor Allah war nichts, nach Ihm ist nichts. Was das für deine Entscheidungen und Sorgen bedeutet.", datei: "lernseiten/deen-namen-51.html", video: "https://www.youtube.com/watch?v=UZXwYfRQcdk" },
                { titel: "Der Offenbare und der Verborgene", kurz: "Niemand sieht Allah, und doch ist Er näher als alles andere. Zwei Namen, die zusammengehören.", datei: "lernseiten/deen-namen-53.html", video: "https://www.youtube.com/watch?v=AnJor8oxo4I" }
              ]
            },
            {
              id: "barmherzigkeit",
              nummer: 3,
              titel: "Barmherzigkeit und Liebe",
              beschreibung: "Ar-Rahman, Ar-Rauf, Al-Wadud, Al-Halim, Al-Latif, Ar-Rafiq und weitere.",
              teile: [
                { titel: "Ar-Rahman und Ar-Rahim: zwei Namen der Gnade", kurz: "Woher die zwei Namen kommen, wie sie sich unterscheiden und warum Allah eine verborgene Sünde gern verdeckt.", datei: "lernseiten/deen-namen-06.html", video: "https://www.youtube.com/watch?v=LD6p7UETv0M" },
                { titel: "Allahs Gnade ist grösser als Sein Zorn", kurz: "Welche Namen neben Ar-Rahim stehen, was die hundert Teile der Gnade sind und warum niemand aufgeben soll.", datei: "lernseiten/deen-namen-07.html", video: "https://www.youtube.com/watch?v=XD6pC0dewaI" },
                { titel: "Ar-Raʾuf: die zarteste Form der Gnade", kurz: "Was Erbarmen von Gnade unterscheidet, warum eine Prüfung weh tun darf und wie man Gaben wirklich geniesst.", datei: "lernseiten/deen-namen-08.html", video: "https://www.youtube.com/watch?v=SEApAYbLmnk" },
                { titel: "Al-Wadud: Er liebt und wird geliebt", kurz: "Wen Allah liebt, wen nicht, wie man Seine Liebe gewinnt und welche Arten von Liebe es gibt.", datei: "lernseiten/deen-namen-09.html", video: "https://www.youtube.com/watch?v=fPrL0Akzwgk" },
                { titel: "Al-Wadud: Wie der Glaube süss wird", kurz: "Drei Dinge, die den Glauben süss machen, wie Liebe vom Himmel auf die Erde kommt und worum der Prophet ﷺ bat.", datei: "lernseiten/deen-namen-10.html", video: "https://www.youtube.com/watch?v=6TzKOHKOTSw" },
                { titel: "Al-Halim: Er könnte sofort strafen und wartet", kurz: "Allah sieht jede Sünde und lässt dir trotzdem Zeit. Was das bedeutet und wie du selbst nachsichtig wirst.", datei: "lernseiten/deen-namen-11.html", video: "https://www.youtube.com/watch?v=dIw23Kd7mjU" },
                { titel: "Al-Latif: Gutes auf Wegen, die du nicht siehst", kurz: "Allah kennt das Feinste und führt dich sanft zum Guten. Oft merkst du es erst viel später.", datei: "lernseiten/deen-namen-12.html", video: "https://www.youtube.com/watch?v=iXQZJ1Z-Y8U" },
                { titel: "Der Feinfühlige: Vertrauen wie beim besten Arzt", kurz: "Eine Predigt über Al-Latif. Wer weiss, dass Allah jedes Detail kennt und gütig ist, bleibt auch in Prüfungen ruhig.", datei: "lernseiten/deen-namen-52.html", video: "https://www.youtube.com/watch?v=YwXShrOl5OE" },
                { titel: "Ar-Rafiq: Sanft erreicht man mehr", kurz: "Warum Allah die Sanftmut liebt, wie Musa mit Pharao reden sollte und was das für Familie und Alltag heisst.", datei: "lernseiten/deen-namen-13.html", video: "https://www.youtube.com/watch?v=r24JQtw9dDE" },
                { titel: "Al-Hannan: Liebevoller als eine Mutter", kurz: "Ist Al-Hannan ein Name Allahs? Wie Gelehrte das prüfen, und wie Wissen über Allah dein Herz bewegt.", datei: "lernseiten/deen-namen-14.html", video: "https://www.youtube.com/watch?v=mHn3p-sNNb0" },
                { titel: "Al-Hayiyy: Er lässt deine Hände nicht leer", kurz: "Allah weist erhobene Hände nicht ab. Und Er liebt es, wenn wir Schamgefühl haben, auch wenn uns keiner sieht.", datei: "lernseiten/deen-namen-50.html", video: "https://www.youtube.com/watch?v=L3juP-xiRnU" }
              ]
            },
            {
              id: "vergebung",
              nummer: 4,
              titel: "Vergebung und Reue",
              beschreibung: "Al-Ghafur, Al-Afuww und At-Tawwab.",
              teile: [
                { titel: "Drei Namen der Vergebung", kurz: "Warum es für Vergebung mehrere Namen gibt, was zudecken von löschen unterscheidet und wie man von einer Sünde loskommt.", datei: "lernseiten/deen-namen-15.html", video: "https://www.youtube.com/watch?v=SdLHDLwjRIc" },
                { titel: "Al-Ghafur: Wie oft darf ich noch kommen?", kurz: "Der Sprecher erklärt die Namen der Vergebung noch einmal neu: mit drei Sorgen, einem Garten und einer Waschmaschine.", datei: "lernseiten/deen-namen-19.html", video: "https://www.youtube.com/watch?v=_9aIaoEeUbo" },
                { titel: "Viele Wege zur Vergebung", kurz: "Verzeihen, spenden, sich waschen, beten, warten: Was im Koran und in Hadithen Sünden löscht.", datei: "lernseiten/deen-namen-20.html", video: "https://www.youtube.com/watch?v=tl3AqaCnK-0" },
                { titel: "Drei Namen, drei Antworten: die Vergebung Allahs", kurz: "Warum hat Allah für eine Eigenschaft mehrere Namen? Weil jeder Name eine Frage deines Herzens beantwortet.", datei: "lernseiten/deen-namen-49.html", video: "https://www.youtube.com/watch?v=MZLYatD7ozc" },
                { titel: "Al-Afuww: Er wischt die Spuren weg", kurz: "Allah verzeiht, obwohl Er strafen könnte. Wie auch du verzeihen lernst, und warum das keine Schwäche ist.", datei: "lernseiten/deen-namen-16.html", video: "https://www.youtube.com/watch?v=fQtQYILBeec" },
                { titel: "At-Tawwab: Reue beginnt bei Allah", kurz: "Bevor du bereust, hat Allah dir schon die Tür geöffnet. Und Er nimmt deine Rückkehr an, immer wieder.", datei: "lernseiten/deen-namen-17.html", video: "https://www.youtube.com/watch?v=of8YL86rPfI" },
                { titel: "As-Sittir: der Vorhang vor deinen Fehlern", kurz: "Wie echte Reue geht, ob Propheten Fehler machten, und warum Allah deine Sünden vor anderen verbirgt.", datei: "lernseiten/deen-namen-18.html", video: "https://www.youtube.com/watch?v=VN9a7cDC_ws" }
              ]
            },
            {
              id: "grosszuegigkeit",
              nummer: 5,
              titel: "Grosszügigkeit und Versorgung",
              beschreibung: "Al-Karim, Al-Wahhab, Ar-Razzaq, Al-Mannan, Al-Fattah und weitere.",
              teile: [
                { titel: "Al-Karim: Er gibt, bevor du fragst", kurz: "Woher der Name kommt, sieben Arten zu geben und warum Allah niemanden mit leeren Händen gehen lässt.", datei: "lernseiten/deen-namen-22.html", video: "https://www.youtube.com/watch?v=xBIHsn830ak" },
                { titel: "Mehr geben als nötig", kurz: "Al-Jawad gibt gern, Al-Muhsin tut Gutes. Und was heisst das für Streit, Ehe und Kinder?", datei: "lernseiten/deen-namen-23.html", video: "https://www.youtube.com/watch?v=POs_5uJ3-6Q" },
                { titel: "Al-Wahhab: Ein Geschenk nach dem anderen", kurz: "Der Glaube, ein Kind, der heutige Tag: Warum das alles Geschenke sind und keine Selbstverständlichkeit.", datei: "lernseiten/deen-namen-24.html", video: "https://www.youtube.com/watch?v=aCgvEYfwJqo" },
                { titel: "Ar-Razzaq: Wer versorgt dich wirklich?", kurz: "Der Chef, die Bank oder Allah? Über Vertrauen, erlaubtes Geld und die Versorgung für das Herz.", datei: "lernseiten/deen-namen-25.html", video: "https://www.youtube.com/watch?v=X4dSOWsXo4U" },
                { titel: "Al-Mannan: Tu Gutes und vergiss es", kurz: "Allah darf uns an Seine Gaben erinnern. Warum ist es hässlich, wenn wir das untereinander tun?", datei: "lernseiten/deen-namen-26.html", video: "https://www.youtube.com/watch?v=IltVLK-P8bA" },
                { titel: "Al-Muti: Niemand kann dir nehmen, was Er gibt", kurz: "Über deine Stärken, Vögel mit leerem Magen, eine Mutter in der Wüste und das Haus des Lobes.", datei: "lernseiten/deen-namen-27.html", video: "https://www.youtube.com/watch?v=2XswrvteneA" },
                { titel: "Al-Muqit: Nahrung für Körper und Seele", kurz: "Dein Bauch meldet sich, wenn er leer ist. Deine Seele auch? Ein Name über Brot, Koran und kleine Schritte.", datei: "lernseiten/deen-namen-65.html", video: "https://www.youtube.com/watch?v=llf7evgXUk4" },
                { titel: "Der Türen öffnet und Kranke heilt", kurz: "Al-Fattah öffnet verschlossene Türen und entscheidet gerecht. Asch-Schafi heilt, und warum du trotzdem zum Arzt gehst.", datei: "lernseiten/deen-namen-60.html", video: "https://www.youtube.com/watch?v=0NzOGDJkZRs" },
                { titel: "Er hält zurück und Er gibt", kurz: "Eine geschlossene und eine offene Hand: zwei Namen, die man zusammen nennt. Und was steigende Preise damit zu tun haben.", datei: "lernseiten/deen-namen-66.html", video: "https://www.youtube.com/watch?v=CnyJXT0NPoE" },
                { titel: "Warum habe ich nicht mehr?", kurz: "Jeder hat 100 Prozent bekommen, nur anders verteilt. Und die Hand der Vergebung ist Tag und Nacht ausgestreckt.", datei: "lernseiten/deen-namen-67.html", video: "https://www.youtube.com/watch?v=Ww5GYhDvXek" }
              ]
            },
            {
              id: "schoepfung",
              nummer: 6,
              titel: "Schöpfung und Wissen",
              beschreibung: "Al-Khaliq, Al-Bari, Al-Musawwir und Al-Alim.",
              teile: [
                { titel: "Fünf Namen für den Schöpfer", kurz: "Planen, hervorbringen, gestalten: Warum es für das Erschaffen mehr als ein Wort braucht.", datei: "lernseiten/deen-namen-29.html", video: "https://www.youtube.com/watch?v=_2rjMhVGm8E" },
                { titel: "Woher wissen wir, dass es Allah gibt?", kurz: "Ein Ball, der nie geworfen wird, ein Sturm auf dem Schrottplatz und ein Baby. Fünf Argumente zum Mitdenken.", datei: "lernseiten/deen-namen-30.html", video: "https://www.youtube.com/watch?v=o7_TbvB7B8Q" },
                { titel: "Al-Musawwir: Er hat dich schön gestaltet", kurz: "Wer etwas baut, kennt die Anleitung. Und was heisst es, dass Adam «nach seiner Gestalt» erschaffen wurde?", datei: "lernseiten/deen-namen-31.html", video: "https://www.youtube.com/watch?v=FbcbKG_26tY" },
                { titel: "Al-Alim: Kein Blatt fällt, ohne dass Er es weiss", kurz: "Gestern, heute, morgen und sogar das, was nie passiert ist: Was heisst es, alles zu wissen?", datei: "lernseiten/deen-namen-32.html", video: "https://www.youtube.com/watch?v=PS9g9BYrv3Y" },
                { titel: "Al-Alim, Teil 2: Wissen ist nicht Weisheit", kurz: "Ein Vogel trinkt aus dem Meer, eine Frau vergisst alles ausser dem Gebet, und Yaqub findet Geduld.", datei: "lernseiten/deen-namen-33.html", video: "https://www.youtube.com/watch?v=eLo2oVduE14" }
              ]
            },
            {
              id: "macht",
              nummer: 7,
              titel: "Macht und Grösse",
              beschreibung: "Al-Aziz, Al-Qawiyy, Al-Majid, Al-Kabir, Al-Azim, Al-Jabbar und weitere.",
              teile: [
                { titel: "Al-Aziz: Wer gibt dir wirklich Würde?", kurz: "Allah ist mächtig und unbesiegbar. Wer Ehre sucht, findet sie bei Ihm und nicht bei Autos oder Marken.", datei: "lernseiten/deen-namen-34.html", video: "https://www.youtube.com/watch?v=moVtXqrqS9M" },
                { titel: "Al-Qawiyy: Es gibt keine Kraft ausser durch Allah", kurz: "Was Stärke von Fähigkeit unterscheidet, und warum ein kurzer Satz ein Schatz des Paradieses ist.", datei: "lernseiten/deen-namen-35.html", video: "https://www.youtube.com/watch?v=ZVLG9eHEUtI" },
                { titel: "Al-Majid: «Mein Diener rühmt Mich»", kurz: "Bei einem Satz in der Fatiha antwortet dir Allah mit genau diesem Wort. Welcher ist es?", datei: "lernseiten/deen-namen-36.html", video: "https://www.youtube.com/watch?v=R7xfMBd0Vug" },
                { titel: "Al-Kabir: Was heisst «Allahu Akbar» wirklich?", kurz: "Grösser als was? Ein Satz, der dich vom Gebetsruf bis zum Einschlafen begleitet.", datei: "lernseiten/deen-namen-37.html", video: "https://www.youtube.com/watch?v=_CJznIIMQf4" },
                { titel: "Al-Azim: Warum du dich verbeugst", kurz: "Was ein Wal, ein Fussballtraining und dein Gebet miteinander zu tun haben.", datei: "lernseiten/deen-namen-38.html", video: "https://www.youtube.com/watch?v=j3SkUxz0Rc4" },
                { titel: "Al-Azim, zweite Aufnahme: Was ist mir wirklich wichtig?", kurz: "Warum wir vergessen, was wir wissen, und wie aus «egal» wieder «wichtig» wird.", datei: "lernseiten/deen-namen-42.html", video: "https://www.youtube.com/watch?v=UKPrhxc5XMc" },
                { titel: "Al-Qahhar: Ein Vogel mit zwei Flügeln", kurz: "Niemand ist stärker als Allah. Warum das nicht nur Angst macht, sondern auch schützt.", datei: "lernseiten/deen-namen-39.html", video: "https://www.youtube.com/watch?v=OgvrNOfYOYk" },
                { titel: "Al-Jabbar: Er richtet auf, was gebrochen ist", kurz: "Ein Name mit drei Bedeutungen: ein Gips, eine hohe Palme und grosse Macht.", datei: "lernseiten/deen-namen-40.html", video: "https://www.youtube.com/watch?v=ew_AFljd0Y0" },
                { titel: "Al-Mutakabbir: Warum nur Allah so gross sein darf", kurz: "Bei Allah ist Grösse ein Lob, beim Menschen ist Hochmut eine Krankheit. Wie man sie erkennt und heilt.", datei: "lernseiten/deen-namen-41.html", video: "https://www.youtube.com/watch?v=6CTed62tsTA" },
                { titel: "Al-Muhaymin: Er wacht über alles", kurz: "Allah weiss alles, kann alles und sorgt für alle. Warum das Mut macht, zeigen Ibrahim im Feuer und Musa im Fluss.", datei: "lernseiten/deen-namen-43.html", video: "https://www.youtube.com/watch?v=wHcYmmjn6UM" },
                { titel: "Der Höchste: warum du dich tief verneigst", kurz: "Al-Aliyy, Al-A’la und Al-Mutaali: drei Arten von Erhabenheit, und was sie mit deiner Niederwerfung zu tun haben.", datei: "lernseiten/deen-namen-44.html", video: "https://www.youtube.com/watch?v=7In7XNrBvxs" },
                { titel: "Al-Ali, zweite Aufnahme: Der Mann im Handstand", kurz: "Wo ist oben? Warum ein Physikbuch hier nicht hilft, und was du in der Not sagen kannst.", datei: "lernseiten/deen-namen-46.html", video: "https://www.youtube.com/watch?v=SC657xgoctA" }
              ]
            },
            {
              id: "leitung",
              nummer: 8,
              titel: "Heilung, Leitung und Abrechnung",
              beschreibung: "Asch-Schafi, Al-Hadi, Al-Mubin, Al-Hasib und Ad-Dayyan.",
              teile: [
                { titel: "Gesund und krank: übe, solange es dir gut geht", kurz: "Was Ayyub in 18 Jahren Krankheit lehrt, wann Behandlung Pflicht ist und warum du jetzt trainieren solltest.", datei: "lernseiten/deen-namen-61.html", video: "https://www.youtube.com/watch?v=msgl7FtS7I8" },
                { titel: "Al-Hadi: Er zeigt dir den Weg und nimmt dich mit", kurz: "Vom Atmen eines Babys bis zum Tor des Paradieses: vier Arten, wie Allah leitet. Und warum du den ersten Schritt machst.", datei: "lernseiten/deen-namen-62.html", video: "https://www.youtube.com/watch?v=2UxHbry7-sw" },
                { titel: "Al-Mubin: Er lässt dich nicht im Dunkeln", kurz: "Allah ist deutlich, und Er macht deutlich. Ein Name über klare Zeichen, klare Bücher und faire Regeln für alle, die nichts wussten.", datei: "lernseiten/deen-namen-63.html", video: "https://www.youtube.com/watch?v=ox2qE3yUUj0" },
                { titel: "Al-Hasib: Er zählt alles, und Er genügt dir", kurz: "Ein Name mit zwei Seiten: Er zählt jede Tat, sogar einen Gruss. Und Er zählt jede Träne und ist genug für dich.", datei: "lernseiten/deen-namen-64.html", video: "https://www.youtube.com/watch?v=T-vYMxnKYm4" },
                { titel: "Ad-Dayyan: So wie du mit anderen umgehst", kurz: "Der letzte Name der Reihe: Allah gibt jedem sein Recht. Was du anderen tust, kommt zu dir zurück.", datei: "lernseiten/deen-namen-68.html", video: "https://www.youtube.com/watch?v=lw1MXqRes28" }
              ]
            }
          ]
        },
        {
          id: "zweifel",
          nummer: 6,
          titel: "Ohne Zweifel",
          beschreibung: "Woher kommen Zweifel am Glauben, und was hilft dagegen? Eine Einführung und zehn Folgen, nach der Reihe «No Doubt» von Hamza Tzortzis (Sapience Institute).",
          teile: [
            { titel: "Worum es geht: vom Zweifel zur Gewissheit", kurz: "Der Trailer zur Reihe: Zweifel ist wie ein Riss im Fundament. Zehn Strategien sollen helfen, festen Boden zu finden.", datei: "lernseiten/deen-zweifel-01.html", video: "https://www.youtube.com/watch?v=U7cv7FW2sEM" },
            { titel: "Folge 1: Durch welche Brille schaust du?", kurz: "Gewissheit wächst in drei Stufen, wie beim Honig: hören, sehen, schmecken. Und jeder Mensch schaut durch eine Weltanschauung.", datei: "lernseiten/deen-zweifel-02.html", video: "https://www.youtube.com/watch?v=Hisv46EpNts" },
            { titel: "Folge 2: Sei wachsam und füttere nicht jeden Gedanken", kurz: "Die ersten zwei Strategien: Merke, was in dein Herz kommt. Und gib nicht jedem Gedanken Aufmerksamkeit, denn manches Feuer geht ohne Luft aus.", datei: "lernseiten/deen-zweifel-03.html", video: "https://www.youtube.com/watch?v=xwpwYUhnbWA" },
            { titel: "Folge 3: Frage, Zweifel oder Einflüsterung?", kurz: "Drei Dinge sehen ähnlich aus und brauchen doch etwas ganz anderes. Mit einem einfachen Test findest du heraus, was es ist.", datei: "lernseiten/deen-zweifel-04.html", video: "https://www.youtube.com/watch?v=iMjE4np_IeY" },
            { titel: "Folge 4: Der Boden, in dem dein Glaube wächst", kurz: "Dein Iman ist wie ein Samen. Freunde und Bildschirm sind der Boden. Sogar ein Hund wurde geehrt, weil er bei guten Menschen war.", datei: "lernseiten/deen-zweifel-05.html", video: "https://www.youtube.com/watch?v=QmaOKcLoUDM" },
            { titel: "Folge 5: Der Rost auf dem Herzen", kurz: "Der Code stimmt, aber das Schloss ist verrostet. Woher der Rost kommt und welche sieben Mittel das Herz wieder zum Glänzen bringen.", datei: "lernseiten/deen-zweifel-06.html", video: "https://www.youtube.com/watch?v=_fTVE6iKceo" },
            { titel: "Folge 6: Geh näher ran und denk gründlich nach", kurz: "Ein Schatten macht Angst, bis du näher gehst und einen Schneemann siehst. Drei Fragen helfen dir, jede laute Behauptung zu prüfen.", datei: "lernseiten/deen-zweifel-07.html", video: "https://www.youtube.com/watch?v=0PnSqKF1CZ0" },
            { titel: "Folge 7: Mach das Licht an: Wissen", kurz: "Eine Bibliothek im Dunkeln nützt nichts. Wissen ist das Licht, das viele Zweifel verschwinden lässt, zum Beispiel beim Erbrecht.", datei: "lernseiten/deen-zweifel-08.html", video: "https://www.youtube.com/watch?v=tK9SmZs_ubE" },
            { titel: "Folge 8: Hab den Mut zu fragen", kurz: "Wer sich verlaufen hat, darf nach dem Weg fragen. Auch die Gefährten stellten schwierige Fragen, und sogar Musa lernte von einem anderen.", datei: "lernseiten/deen-zweifel-09.html", video: "https://www.youtube.com/watch?v=o_-rRCRCa3s" },
            { titel: "Folge 9: Schmerz und sein Sinn", kurz: "Zwei Menschen erleben denselben Verlust. Einer zerbricht, einer findet Halt. Es geht darum, welche Bedeutung wir dem Schmerz geben.", datei: "lernseiten/deen-zweifel-10.html", video: "https://www.youtube.com/watch?v=tXPf6sKByCA" },
            { titel: "Folge 10: Die letzte Strategie ist ein Bittgebet", kurz: "Neun Strategien nützen nichts ohne Allahs Hilfe. Darum endet die Reihe mit Dua und mit sechs Bittgebeten für ein festes Herz.", datei: "lernseiten/deen-zweifel-11.html", video: "https://www.youtube.com/watch?v=_KpAerF92VY" }
          ]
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
        },
        {
          id: "matura",
          nummer: 2,
          titel: "Matura",
          beschreibung: "Vorbereitung auf die Maturaprüfungen.",
          gruppen: [
            {
              id: "buecher",
              nummer: 1,
              titel: "Bücher",
              beschreibung: "Handlung, Figuren und Analyse für die mündliche Prüfung.",
              teile: [
                { titel: "Des Teufels General", kurz: "Carl Zuckmayer: General Harras zwischen Flugleidenschaft, Mitschuld und Gewissen.", datei: "lernseiten/dunya-matura-des-teufels-general.html" },
                { titel: "Kleider machen Leute", kurz: "Gottfried Keller: Ein armer Schneider wird für einen Grafen gehalten.", datei: "lernseiten/dunya-matura-kleider-machen-leute.html" },
                { titel: "L'Avare", kurz: "Molière: Ein Geizhals liebt sein Geld mehr als seine Kinder.", datei: "lernseiten/dunya-matura-l-avare.html" }
              ]
            }
          ]
        }
      ]
    }
  ]
};
