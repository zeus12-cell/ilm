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
                { titel: "Kleider machen Leute", kurz: "Gottfried Keller: Ein armer Schneider wird für einen Grafen gehalten.", datei: "lernseiten/dunya-matura-kleider-machen-leute.html" }
              ]
            }
          ]
        }
      ]
    }
  ]
};
