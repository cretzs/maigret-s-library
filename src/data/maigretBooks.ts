export interface MaigretBook {
  id: string;
  titleEn: string;
  titleFr: string;
  titleIt?: string;
  year: number;
  publisher?: string;
  synopsisEn?: string;
  synopsisIt?: string;
  rating?: number;
}

export const maigretBooks: MaigretBook[] = [
  { 
    id: "1", 
    titleEn: "Pietr the Latvian", 
    titleFr: "Pietr-le-Letton",
    titleIt: "Pietr il Lettone",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "This novel marks the official birth of Inspector Maigret. Maigret's presence at the Majestic had something inevitably hostile about it. He was like a block of granite that the environment refused to assimilate.",
    synopsisIt: "Questo romanzo segna l'atto di nascita ufficiale del commissario Maigret. La presenza di Maigret al Majestic aveva inevitabilmente qualcosa di ostile. Era come un blocco di granito che l'ambiente rifiutava di assimilare."
  },
  { 
    id: "2", 
    titleEn: "The Hanged Man of Saint-Pholien", 
    titleFr: "Le pendu de Saint-Pholien",
    titleIt: "L'impiccato di Saint-Pholien",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "Bremen, a late November night. In a seedy hotel, a man shoots himself in the mouth before Maigret's eyes. From this apparently inexplicable suicide, the investigation leads the inspector from Bremen to Paris, from Paris to Reims, and finally to Liège, where he discovers a secret society: the Brotherhood of the Apocalypse.",
    synopsisIt: "Brema, una notte di fine novembre. In un albergo di infima categoria, un uomo si spara un colpo di rivoltella in bocca sotto gli occhi di Maigret. Da questo suicidio apparentemente inspiegabile prende le mosse un'inchiesta che porterà il commissario da Brema a Parigi, da Parigi a Reims, e infine a Liegi, dove scoprirà una società segreta: la Confraternita dell'Apocalisse."
  },
  { 
    id: "3", 
    titleEn: "The Dancer at the Gai-Moulin", 
    titleFr: "La danseuse du Gai-Moulin",
    titleIt: "La ballerina del Gai-Moulin",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "In the darkness, the venue is vast as a cathedral. Two young men, Delfosse and Chabot, strike a match. They stop for a second to catch their breath. And suddenly the match falls, while Delfosse lets out a sharp cry... There seems to be a body lying on the floor, next to the bar...",
    synopsisIt: "Nell'oscurità il locale è vasto come una cattedrale. Due giovani, Delfosse e Chabot, accendono un fiammifero. Si fermano un secondo per riprendere fiato. E all'improvviso il fiammifero cade, mentre Delfosse lancia un grido acuto... Sembrava un corpo disteso sul pavimento, accanto al bar..."
  },
  { 
    id: "4", 
    titleEn: "The Late Monsieur Gallet", 
    titleFr: "Monsieur Gallet, décédé",
    titleIt: "Il defunto signor Gallet",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "Instead of becoming more complete and more decipherable, the character was becoming elusive... In 'The Late Monsieur Gallet', the 'Maigret method' begins to take precise shape: 'letting oneself be impregnated by the atmosphere', 'bringing the image of the dead man into focus'.",
    synopsisIt: "Invece di farsi più completo e più decifrabile, il personaggio stava diventando inafferrabile... Nel Defunto signor Gallet comincia a delinearsi con precisione il 'metodo Maigret': «lasciarsi impregnare dall'atmosfera», «mettere a fuoco l'immagine del morto»."
  },
  { 
    id: "5", 
    titleEn: "A Harbor of Fog", 
    titleFr: "Le port des brumes",
    titleIt: "Il porto delle nebbie",
    year: 1932, 
    publisher: "Fayard",
    synopsisEn: "Maigret was looking at Joris, and a slight smile played on his lips. Strange man! For five days, unable to give him a name, they had called him 'the Man' at the Quai des Orfèvres. The novel is entirely set in the silent fogs of Ouistreham.",
    synopsisIt: "Maigret guardava Joris, e un lieve sorriso gli errava sulle labbra. Strano uomo! Per cinque giorni, non riuscendo a dargli un nome, al Quai des Orfèvres l'avevano chiamato 'l'Uomo'. Il romanzo è interamente ambientato nelle nebbie silenziose di Ouistreham."
  },
  { 
    id: "6", 
    titleEn: "The Yellow Dog", 
    titleFr: "Le chien jaune",
    titleIt: "Il cane giallo",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "There was an exaggerated humility about her. Her ringed eyes, her way of moving without making noise, without brushing against things... In the dialogues with Inspector Leroy, the inspector explains his 'unorthodox' method, based on intuition rather than deduction.",
    synopsisIt: "C'era in lei un'umiltà esagerata. I suoi occhi cerchiati, il suo modo di muoversi senza far rumore, senza sfiorare le cose... Nei dialoghi con l'ispettore Leroy, il commissario spiega il suo modo di procedere così poco 'ortodosso', fondato sull'intuizione e non sulla deduzione."
  },
  { 
    id: "7", 
    titleEn: "The Madman of Bergerac", 
    titleFr: "Le fou de Bergerac",
    titleIt: "Il pazzo di Bergerac",
    year: 1932, 
    publisher: "Fayard",
    synopsisEn: "The stranger, reaching the end of the corridor, opened the door. At that precise moment the train slows. On either side of the railway one can glimpse a forest. And the man jumps off, disappearing beyond the embankment. A moment of reflection, then Maigret also leaps.",
    synopsisIt: "Lo sconosciuto, giunto in fondo al corridoio, ha aperto lo sportello. In quel preciso momento il treno rallenta. Ai lati della strada ferrata si intravede una foresta. E l'uomo salta giù, scomparendo al di là della scarpata. Un attimo di riflessione, poi anche Maigret si lancia."
  },
  { 
    id: "8", 
    titleEn: "A Man's Head", 
    titleFr: "La tête d'un homme",
    titleIt: "Una testa in gioco",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "'Do you want some advice, Inspector?' Radek had lowered his voice and leaned towards his interlocutor. 'Let it go!... You're getting into a terrible mess...' Simenon opposes Maigret with an adversary worthy of him: the disturbing Radek.",
    synopsisIt: "'Vuole un buon consiglio, commissario?'. Radek aveva abbassato la voce e si era chinato verso il suo interlocutore. 'Lasci perdere!... Si sta mettendo in un terribile pasticcio...'. Simenon oppone a Maigret un avversario alla sua altezza: l'inquietante Radek."
  },
  { 
    id: "9", 
    titleEn: "The Two-Penny Bar", 
    titleFr: "La guinguette à deux sous",
    titleIt: "La balera da due soldi",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "'One night... It must have been about three... From afar we see a door opening... A fellow comes out pushing another... He shoves him into a car, sits behind the wheel... We're already on the rear bumper... We drive through a lot of streets... Finally he reaches the Canal Saint-Martin, and then we understand what he's looking for...'",
    synopsisIt: "'Una notte... Saranno state più o meno le tre... Da lontano vediamo una porta che si apre... Un tizio esce spingendone un altro... Lo ficca in macchina, si siede al volante... Il mio socio mi lancia un'occhiata e siamo già sul paraurti posteriore... Giriamo per un sacco di strade... Alla fine arriva al canale Saint-Martin, e allora capiamo cosa cerca...'"
  },
  { 
    id: "10", 
    titleEn: "A Crime in Holland", 
    titleFr: "Un crime en Hollande",
    titleIt: "Un delitto in Olanda",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "'Look...' murmured Duclos, pointing to the landscape around them, the spotless little village where everything was in order like a good housewife's cupboard. In his obstinate and inexorable search for the truth, Maigret lays bare the tangle of unfulfilled desires behind puritanical respectability.",
    synopsisIt: "'Guardi...' mormorò Duclos indicando il paesaggio intorno a loro, il paesino pulitissimo dove tutto era in ordine come nella credenza di una brava massaia. Nella sua ostinata e inesorabile ricerca della verità, Maigret mette a nudo il groviglio di desideri inappagati dietro il perbenismo puritano."
  },
  { 
    id: "11", 
    titleEn: "The Night at the Crossroads", 
    titleFr: "La nuit du carrefour",
    titleIt: "Il crocevia delle Tre Vedove",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "She came forward, her figure still indistinct in the semi-darkness. She came forward like the protagonist of a film, or rather like the woman of an adolescent's dreams. The little light still suspended in the air concentrated on her light blonde hair, on her opaque face.",
    synopsisIt: "Lei veniva avanti, la figura ancora indistinta nella semioscurità. Veniva avanti come la protagonista di un film, o meglio come la donna dei sogni di un adolescente. La poca luce ancora sospesa nell'aria si concentrava sui suoi capelli biondi e leggeri, sul viso opaco."
  },
  { 
    id: "12", 
    titleEn: "The Saint-Fiacre Affair", 
    titleFr: "L'affaire Saint-Fiacre",
    titleIt: "Il caso Saint-Fiacre",
    year: 1932, 
    publisher: "Fayard",
    synopsisEn: "The Countess of Saint-Fiacre still held her face in her hands. 'Ite missa est... The mass is over...' Only then did Maigret understand how anxious he had been. This novel shows us a Maigret far from infallible. Maigret is not Sherlock Holmes nor Poirot.",
    synopsisIt: "La contessa di Saint-Fiacre teneva ancora la faccia tra le mani. 'Ite missa est... La messa è finita...'. Solo allora Maigret capì quanto era stato angosciato. Questo romanzo ci mostra un Maigret tutt'altro che infallibile. Maigret non è Sherlock Holmes né Poirot."
  },
  { 
    id: "13", 
    titleEn: "The Flemish House", 
    titleFr: "Chez les Flamands",
    titleIt: "La casa dei Fiamminghi",
    year: 1932, 
    publisher: "Fayard",
    synopsisEn: "So what was he doing in that place? He wasn't on an official mission! Someone was accusing the Flemish of having killed a young woman, but he wasn't even sure she was dead! And if she was dead, had they really killed her?",
    synopsisIt: "Insomma, che cosa ci faceva in quel posto? Non era in missione ufficiale! Qualcuno accusava i fiamminghi di avere ucciso una giovane donna, ma non era nemmeno sicuro che fosse morta! E, ammesso che fosse morta, l'avevano davvero uccisa?"
  },
  { 
    id: "14", 
    titleEn: "Liberty Bar", 
    titleFr: "Liberty Bar",
    titleIt: "Liberty Bar",
    year: 1932, 
    publisher: "Fayard",
    synopsisEn: "There was a holiday atmosphere. Maigret, however, was dressed in black as in Paris, and wore a bowler hat, a hat that was completely out of place there. Holidays! Watch the changing bottom of the sea from a boat painted green or orange... But above all not having to worry about a stranger who had been stabbed in the back!",
    synopsisIt: "C'era aria di vacanza. Maigret, invece, era vestito di nero come a Parigi, e portava la bombetta, un cappello che lì era proprio stonato. Le vacanze! Guardare il fondo cangiante del mare da una barca dipinta di verde o di arancione... Ma soprattutto non doversi preoccupare di uno sconosciuto che si era preso una coltellata alla schiena!"
  },
  { 
    id: "15", 
    titleEn: "The Shadow Puppet", 
    titleFr: "L'ombre chinoise",
    titleIt: "L'ombra cinese",
    year: 1932, 
    publisher: "Fayard",
    synopsisEn: "On a corner of the desk lay the police bulletin, open, with the mug shots of about twenty wanted men. Almost all faces with bestial features, bearing the mark of depravity. Maigret, however, would have preferred to deal with them rather than with that slimy grayness, with those stories of family matters.",
    synopsisIt: "Su un angolo della scrivania c'era, aperto, il bollettino della polizia con le foto segnaletiche di una ventina di ricercati. Quasi tutte facce dai tratti bestiali, che portavano il marchio della depravazione. Maigret, tuttavia, avrebbe preferito aver a che fare con loro piuttosto che con quel vischioso grigiore, con quelle storie di vicende familiari."
  },
  { 
    id: "16", 
    titleEn: "The Carter of 'La Providence'", 
    titleFr: "Le charretier de la «Providence»",
    titleIt: "Il cavallante della «Providence»",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "'What the devil was that woman doing in such a place?'. In a stable, with her pearl earrings, her signed bracelet, her white suede shoes! She must have arrived still alive, since the crime was committed after ten in the evening. But how? And why?",
    synopsisIt: "'Che diavolo ci faceva quella donna in un posto simile?'. In una stalla, con gli orecchini di perle, il braccialetto firmato, le scarpe di camoscio bianco! Doveva essere arrivata ancora viva, visto che il delitto era stato commesso dopo le dieci di sera. Ma in che modo? E perché?"
  },
  { 
    id: "17", 
    titleEn: "The Grand Banks Café", 
    titleFr: "Au rendez-vous des Terre-Neuvas",
    titleIt: "All'insegna di Terranova",
    year: 1931, 
    publisher: "Fayard",
    synopsisEn: "'You may sit down...' 'No, thank you!' said the woman, who was decidedly the more nervous of the two. Maigret could see her face, lit by the harsh light of a lamp. A pretty girl, in the popular sense of the term. A girl with appetizing curves.",
    synopsisIt: "'Potete sedervi...' 'No, grazie!' disse la donna che, tra i due, era decisamente la più nervosa. Maigret poteva vederla in faccia, illuminata dalla luce violenta di una lampada. Una bella ragazza, nell'accezione popolare del termine. Una ragazza dalle forme appetitose."
  },
  { 
    id: "18", 
    titleEn: "Lock No. 1", 
    titleFr: "L'écluse n.1",
    titleIt: "La chiusa n. 1",
    year: 1933, 
    publisher: "Fayard",
    synopsisEn: "'Listen, Inspector. I'll tell you something important and I advise you to keep it in mind. No one has ever played smart with Mimile!' Maigret was pleased, for the first time in a long while, to find himself facing a character truly worth knowing.",
    synopsisIt: "'Stia a sentire, commissario. Le dirò una cosa importante e le consiglio di tenerla bene a mente. Nessuno ha mai fatto il furbo con Mimile!'. Maigret per la prima volta dopo tanto tempo si rallegrò di trovarsi davanti un personaggio che valeva davvero la pena di conoscere."
  },
  { 
    id: "19", 
    titleEn: "The Judge's House", 
    titleFr: "La maison du juge",
    titleIt: "La casa del giudice",
    year: 1942, 
    publisher: "Gallimard",
    synopsisEn: "A moment later the improbable happened. The man was there again, bent over a long mass that he was dragging through the mud. It must have been very heavy. He was certainly Judge Forlacroix. And what he was dragging in the mud was certainly the inert body of a man!",
    synopsisIt: "Un attimo dopo l'inverosimile accadde. L'uomo era di nuovo lì, curvo su una lunga massa che trascinava nel fango. Doveva essere pesantissima. Era senz'altro il giudice Forlacroix. E quello che trascinava nel fango era certamente il corpo inerte di un uomo!"
  },
  { 
    id: "20", 
    titleEn: "Maigret", 
    titleFr: "Maigret",
    titleIt: "Maigret",
    year: 1934, 
    publisher: "Fayard",
    synopsisEn: "Maigret lit his pipe, let the match burn to the end and then stood up calling: 'Waiter!'. Standing in the middle of the room with his imposing bulk, he waited. 'I've had enough with this one' Simenon announces to his astonished publisher, delivering the nineteenth investigation.",
    synopsisIt: "Maigret accese la pipa, lasciò che il fiammifero bruciasse fino in fondo e poi si alzò chiamando: 'Cameriere!'. Ritto in mezzo alla sala con la sua mole imponente, aspettava. 'Con questa ho chiuso' annuncia Simenon al suo editore esterrefatto, consegnandogli la diciannovesima inchiesta."
  },
  { 
    id: "21", 
    titleEn: "Maigret and the Hotel Majestic", 
    titleFr: "Les caves du Majestic",
    titleIt: "I sotterranei del Majestic",
    year: 1942, 
    publisher: "Gallimard",
    synopsisEn: "'Have they killed someone from the staff?' she asked, surprised but unemotional. 'No, but it happened in the cellars... A wealthy client, strangled at six in the morning, not in her room but in the locker room in the cellars... What was such a woman doing in the cellars?'",
    synopsisIt: "'Hanno ucciso qualcuno del personale?' chiese sorpresa ma senza emozione. 'No, però è successo nei sotterranei... Una cliente facoltosa, strangolata alle sei del mattino, non in camera sua ma nello spogliatoio dei sotterranei... Che cosa ci faceva una così nei sotterranei?'"
  },
  { 
    id: "22", 
    titleEn: "Inspector Cadaver", 
    titleFr: "L'inspecteur Cadavre",
    titleIt: "L'ispettore Cadavre",
    year: 1944, 
    publisher: "Gallimard",
    synopsisEn: "For everyone, from the old ladies peering behind the curtains to the children who had just passed him, he was the intruder, the undesirable. He found himself facing a sort of negative alter ego: the sly, livid, resentful Justin Cavre, known as Inspector Cadaver.",
    synopsisIt: "Per tutti, dalle vecchiette appostate dietro le tendine ai ragazzini che lo avevano superato, lui era l'intruso, l'indesiderabile. Si trovò di fronte una sorta di alter ego negativo: il subdolo, livido, risentito Justin Cavre, detto l'ispettore Cadavre."
  },
  { 
    id: "23", 
    titleEn: "Maigret on Holiday", 
    titleFr: "Les vacances de Maigret",
    titleIt: "Le vacanze di Maigret",
    year: 1948, 
    publisher: "Presses Cité",
    synopsisEn: "At what moment of the day could they have slipped that note into his pocket? 'For pity's sake, ask to see the patient in room 15'. No signature. Two words, above all, irritated him: 'for pity's sake'. Why 'for pity's sake'?",
    synopsisIt: "In quale momento della giornata avevano potuto infilargli quel foglietto in tasca? 'Per pietà, chieda di vedere la malata del 15'. Niente firma. Due paroline, soprattutto, lo irritavano: 'per pietà'. Perché 'per pietà'?"
  },
  { 
    id: "24", 
    titleEn: "Signed, Picpus", 
    titleFr: "Signé Picpus",
    titleIt: "Firmato Picpus",
    year: 1944, 
    publisher: "Gallimard",
    synopsisEn: "The clerk stares at the folder open in front of him. One of the lenses, acting as a mirror, reflects the ink traces that have dried on the blotting paper. He manages to distinguish a word: I will kill. He looks more carefully and sees the original writing in full: 'Tomorrow, at five in the afternoon, I will kill the fortune teller. Signed Picpus'.",
    synopsisIt: "L'impiegato fissa la cartella che gli sta aperta davanti. Una delle lenti, fungendo da specchio, riflette le tracce di inchiostro che si sono asciugate sulla carta assorbente. Lui riesce a distinguere una parola: ucciderò. Osserva più attentamente e vede per intero la scritta originaria: 'Domani, alle cinque di pomeriggio, ucciderò l'indovina. Firmato Picpus'."
  },
  { 
    id: "25", 
    titleEn: "My Friend Maigret", 
    titleFr: "Mon ami Maigret",
    titleIt: "Il mio amico Maigret",
    year: 1949, 
    publisher: "Presses Cité",
    synopsisEn: "Maigret finds himself accompanied by a Scotland Yard inspector who wants to study his methods. But how can you explain methods when you don't really have any? An investigation under the Mediterranean sun, on a small island where everyone knows everyone.",
    synopsisIt: "Maigret si trova accompagnato da un ispettore di Scotland Yard che vuole studiare i suoi metodi. Ma come spiegare dei metodi quando in realtà non se ne hanno? Un'indagine sotto il sole del Mediterraneo, su una piccola isola dove tutti conoscono tutti."
  },
  { 
    id: "26", 
    titleEn: "Maigret's First Case", 
    titleFr: "La première enquête de Maigret",
    titleIt: "La prima inchiesta di Maigret",
    year: 1949, 
    publisher: "Presses Cité",
    synopsisEn: "A journey back in time: young Maigret, just a simple secretary at the police station, finds himself involved in his first real investigation. The origins of a legend, the first steps of a future great detective.",
    synopsisIt: "Un viaggio nel tempo: il giovane Maigret, ancora semplice segretario al commissariato, si trova coinvolto nella sua prima vera indagine. Le origini di una leggenda, i primi passi di un futuro grande detective."
  },
  { 
    id: "27", 
    titleEn: "Maigret and the Strangled Stripper", 
    titleFr: "Maigret au «Picratt's»",
    titleIt: "Maigret al Picratt's",
    year: 1951, 
    publisher: "Presses Cité",
    synopsisEn: "In the world of Montmartre cabarets, a young stripper is found dead. Maigret immerses himself in the nocturnal atmosphere of the Picratt's, trying to reconstruct the last hours of Arlette's life.",
    synopsisIt: "Nel mondo dei cabaret di Montmartre, una giovane spogliarellista viene trovata morta. Maigret si immerge nell'atmosfera notturna del Picratt's, cercando di ricostruire le ultime ore di vita di Arlette."
  },
  { 
    id: "28", 
    titleEn: "Maigret's Memoirs", 
    titleFr: "Les mémoires de Maigret",
    titleIt: "Le memorie di Maigret",
    year: 1951, 
    publisher: "Presses Cité",
    synopsisEn: "An unusual book where Maigret himself takes the pen to correct the portrait that Simenon has made of him. An intimate reflection on the character and his creator.",
    synopsisIt: "Un libro insolito in cui Maigret stesso prende la penna per correggere il ritratto che Simenon ha fatto di lui. Una riflessione intima sul personaggio e il suo creatore."
  },
  { 
    id: "29", 
    titleEn: "Maigret Gets Angry", 
    titleFr: "La colère de Maigret",
    titleIt: "La collera di Maigret",
    year: 1947, 
    publisher: "Gallimard",
    synopsisEn: "Maigret, now retired, is dragged back into an investigation when his nephew's wife asks for help. Anger boils in the inspector as he faces arrogance and lies.",
    synopsisIt: "Maigret, ormai in pensione, viene trascinato in un'indagine quando la moglie di suo nipote chiede aiuto. La rabbia ribolle nel commissario mentre affronta arroganza e menzogne."
  },
  { 
    id: "30", 
    titleEn: "Maigret and the Burglar's Wife", 
    titleFr: "Maigret et la grande perche",
    titleIt: "Maigret e la Grande Perche",
    year: 1951, 
    publisher: "Presses Cité",
    synopsisEn: "A former prostitute, nicknamed 'the Beanpole' for her height, comes to Maigret. Her husband, a burglar, has discovered a corpse during a job. But how can a thief go to the police?",
    synopsisIt: "Un'ex prostituta, soprannominata 'la Grande Perche' per la sua altezza, si presenta da Maigret. Suo marito, uno scassinatore, ha scoperto un cadavere durante un colpo. Ma come può un ladro andare dalla polizia?"
  },
  { 
    id: "31", 
    titleEn: "Maigret in Montmartre", 
    titleFr: "Maigret en meublé",
    titleIt: "Maigret e la camera in affitto",
    year: 1951, 
    publisher: "Presses Cité",
    synopsisEn: "In a furnished room in a modest Parisian boarding house, a woman is murdered. Maigret immerses himself in the daily life of the tenants, seeking the truth among routine and secrets.",
    synopsisIt: "In una camera ammobiliata di una modesta pensione parigina, una donna viene assassinata. Maigret si immerge nella quotidianità degli inquilini, cercando la verità tra abitudini e segreti."
  },
  { 
    id: "32", 
    titleEn: "Madame Maigret's Friend", 
    titleFr: "L'amie de Madame Maigret",
    titleIt: "L'amica della signora Maigret",
    year: 1950, 
    publisher: "Presses Cité",
    synopsisEn: "Mrs. Maigret's former best friend reappears after years. But behind her visit hides a drama that will involve the inspector in an unexpected investigation.",
    synopsisIt: "La migliore amica di un tempo della signora Maigret ricompare dopo anni. Ma dietro la sua visita si cela un dramma che coinvolgerà il commissario in un'indagine inaspettata."
  },
  { 
    id: "33", 
    titleEn: "Maigret and the Tall Woman", 
    titleFr: "Maigret et la grande perche",
    titleIt: "Maigret e la donna alta",
    year: 1951, 
    publisher: "Presses Cité",
    synopsisEn: "A case that brings Maigret into contact with the world of the Parisian underworld, where a tall, mysterious woman holds the key to a dark secret.",
    synopsisIt: "Un caso che porta Maigret a contatto con il mondo della malavita parigina, dove una donna alta e misteriosa detiene la chiave di un oscuro segreto."
  },
  { 
    id: "34", 
    titleEn: "Maigret, Lognon and the Gangsters", 
    titleFr: "Maigret, Lognon et les gangsters",
    titleIt: "Maigret, Lognon e i gangster",
    year: 1952, 
    publisher: "Presses Cité",
    synopsisEn: "American gangsters in Paris. Inspector Lognon, always unlucky, is beaten by mysterious attackers. Maigret finds himself facing a case with international ramifications.",
    synopsisIt: "Gangster americani a Parigi. L'ispettore Lognon, sempre sfortunato, viene pestato da misteriosi aggressori. Maigret si trova ad affrontare un caso con ramificazioni internazionali."
  },
  { 
    id: "35", 
    titleEn: "Maigret's Revolver", 
    titleFr: "Le revolver de Maigret",
    titleIt: "La rivoltella di Maigret",
    year: 1952, 
    publisher: "Presses Cité",
    synopsisEn: "Someone steals Maigret's revolver. A young man desperate, a family on the verge of tragedy. The inspector must find his weapon before it's too late.",
    synopsisIt: "Qualcuno ruba la rivoltella di Maigret. Un giovane disperato, una famiglia sull'orlo della tragedia. Il commissario deve ritrovare la sua arma prima che sia troppo tardi."
  },
  { 
    id: "36", 
    titleEn: "Maigret Goes to School", 
    titleFr: "Maigret à l'école",
    titleIt: "Maigret va a scuola",
    year: 1954, 
    publisher: "Presses Cité",
    synopsisEn: "In a small village, a schoolteacher is accused of murder. Maigret returns to the world of childhood, among blackboards and inkwells, to discover the truth.",
    synopsisIt: "In un piccolo villaggio, un maestro di scuola viene accusato di omicidio. Maigret torna nel mondo dell'infanzia, tra lavagne e calamai, per scoprire la verità."
  },
  { 
    id: "37", 
    titleEn: "Maigret's Mistake", 
    titleFr: "Maigret se trompe",
    titleIt: "Maigret sbaglia",
    year: 1953, 
    publisher: "Presses Cité",
    synopsisEn: "Even Maigret can be wrong. A case that challenges the inspector's certainties and leads him to question his own method.",
    synopsisIt: "Anche Maigret può sbagliare. Un caso che mette in discussione le certezze del commissario e lo porta a interrogarsi sul proprio metodo."
  },
  { 
    id: "38", 
    titleEn: "Maigret Afraid", 
    titleFr: "Maigret a peur",
    titleIt: "Maigret ha paura",
    year: 1953, 
    publisher: "Presses Cité",
    synopsisEn: "Some gave him a timid greeting, as if to say: 'We know who you are. You won't be intimidated by certain characters'. The diary of a friend of Simenon allows us to enter the immense Shadow Rock Farm of Lakeville, where this novel was written.",
    synopsisIt: "Alcuni gli rivolgevano un saluto timido, come per dirgli: 'Sappiamo chi è lei. Non si lascerà impressionare da certi personaggi'. Il diario di un amico di Simenon ci permette di entrare nell'immensa Shadow Rock Farm di Lakeville, dove questo romanzo fu scritto."
  },
  { 
    id: "39", 
    titleEn: "Maigret and the Man on the Bench", 
    titleFr: "Maigret et l'homme du banc",
    titleIt: "Maigret e l'uomo della panchina",
    year: 1953, 
    publisher: "Presses Cité",
    synopsisEn: "But there was also the matter of the yellow shoes. He too, for years, had dreamed of wearing goose-beak colored shoes. Once, just married, he had decided to buy yellow shoes, but just entering the shop he had almost felt himself blush.",
    synopsisIt: "Ma c'era anche la questione delle scarpe gialle. Anche lui, per anni, aveva sognato di indossare delle scarpe color becco d'oca. Una volta, appena sposato, aveva deciso di comprarsi delle scarpe gialle, ma già solo a entrare nel negozio si era quasi sentito arrossire."
  },
  { 
    id: "40", 
    titleEn: "Maigret Sets a Trap", 
    titleFr: "Maigret tend un piège",
    titleIt: "La trappola di Maigret",
    year: 1955, 
    publisher: "Presses Cité",
    synopsisEn: "As time passed, everyone began to show signs of nervousness and even Maigret was losing some of his confidence. If the man had decided to act immediately?... While they were busy setting him a trap, for all those who had anything to do with him he was a man like any other.",
    synopsisIt: "A mano a mano che il tempo passava, tutti cominciavano a dar segni di nervosismo e perfino Maigret perdeva un po' la sua sicurezza. E se invece l'uomo avesse deciso di agire subito?... Mentre loro erano occupati a tendergli una trappola, per tutti quelli che avevano a che fare con lui era un uomo come gli altri."
  },
  { 
    id: "41", 
    titleEn: "Maigret and the Old Lady", 
    titleFr: "Maigret et les vieillards",
    titleIt: "Maigret e i vecchi signori",
    year: 1960, 
    publisher: "Presses Cité",
    synopsisEn: "Mrs. Maigret was surprised to hear her husband's footsteps on the stairs at half past six. He was more serious than usual, serious and serene at the same time. 'What's for dinner?' he asked at last, as if to free himself from a weight.",
    synopsisIt: "La signora Maigret rimase stupita nell'udire i passi del marito per le scale alle sei e mezzo. Era più serio del solito, serio e sereno al tempo stesso. 'Cosa c'è per cena?' chiese alla fine, come per liberarsi da un peso."
  },
  { 
    id: "42", 
    titleEn: "Maigret Loses His Temper", 
    titleFr: "La colère de Maigret",
    titleIt: "Maigret perde le staffe",
    year: 1963, 
    publisher: "Presses Cité",
    synopsisEn: "He had wide eyes, as if lost in nothingness, a curved back and a slow, lazy step. At those moments, people around him thought he was concentrating. Nothing could be more false. It sometimes happened that he moved his lips, speaking quietly to himself.",
    synopsisIt: "Aveva gli occhi spalancati, come persi nel nulla, la schiena curva e il passo lento e pigro. In quei momenti, le persone intorno a lui pensavano che si stesse concentrando. Niente di più falso. Gli capitava anche di muovere le labbra, di parlare a bassa voce, da solo."
  },
  { 
    id: "43", 
    titleEn: "Maigret and the Bum", 
    titleFr: "Maigret et le clochard",
    titleIt: "Maigret e il barbone",
    year: 1963, 
    publisher: "Presses Cité",
    synopsisEn: "A bum had been attacked under the Pont Marie and thrown into the swollen Seine, but miraculously he had survived. It was a crime without a victim, almost without a murderer, and no one cared about the Doctor, except Léa the fat one and perhaps two or three bums.",
    synopsisIt: "Un barbone era stato aggredito sotto il pont Marie e gettato nella Senna in piena, ma per miracolo se l'era cavata. Era un delitto senza vittima, quasi senza assassino, e nessuno si preoccupava del Dottore, tranne Léa la cicciona e forse due o tre barboni."
  },
  { 
    id: "44", 
    titleEn: "Maigret on the Defensive", 
    titleFr: "Maigret se défend",
    titleIt: "Maigret si difende",
    year: 1964, 
    publisher: "Presses Cité",
    synopsisEn: "'Read...' he said, putting the girl's statement in front of Janvier. At the twentieth line Janvier blushed. 'Who has dared to...'. Janvier and Lucas were Maigret's oldest collaborators and between the three of them few words were needed to understand each other.",
    synopsisIt: "'Leggi...' disse mettendo davanti a Janvier la deposizione della ragazza. Alla ventesima riga Janvier arrossì. 'Chi mai si è permesso di...'. Janvier e Lucas erano i più vecchi collaboratori di Maigret e fra loro tre non servivano tante parole per capirsi."
  },
  { 
    id: "45", 
    titleEn: "The Patience of Maigret", 
    titleFr: "La patience de Maigret",
    titleIt: "La pazienza di Maigret",
    year: 1965, 
    publisher: "Presses Cité",
    synopsisEn: "Maigret felt less light than when he had woken up that morning. People had a mania for asking him about his methods. Some even claimed to be able to analyze them. He looked at them with a sort of mocking curiosity, since he, most of the time, improvised, relying simply on instinct.",
    synopsisIt: "Maigret si sentiva meno leggero di quando si era svegliato quel mattino. La gente aveva la mania di interrogarlo sui suoi metodi. Alcuni sostenevano addirittura di saperli analizzare, e allora li guardava con una sorta di beffarda curiosità, visto che lui, il più delle volte, improvvisava, basandosi semplicemente sull'istinto."
  },
  { 
    id: "46", 
    titleEn: "Maigret and the Ghost", 
    titleFr: "Maigret et le fantôme",
    titleIt: "Maigret e il fantasma",
    year: 1964, 
    publisher: "Presses Cité",
    synopsisEn: "'May I, dear?... I'm showing the house to Inspector Maigret, the head of the Homicide Squad...' Maigret was as if dumbfounded: in the center of the glass-walled studio stood a white figure that reminded him of the word pronounced by Lognon: the ghost...",
    synopsisIt: "'È permesso, cara?... Sto facendo visitare la casa al commissario Maigret, il capo della Squadra Omicidi...' Maigret rimase come sbigottito: al centro dell'atelier dalle pareti a vetrata si ergeva una figura bianca che gli ricordò la parola pronunciata da Lognon: il fantasma..."
  },
  { 
    id: "47", 
    titleEn: "Maigret's Pickpocket", 
    titleFr: "Le voleur de Maigret",
    titleIt: "Il ladro di Maigret",
    year: 1967, 
    publisher: "Presses Cité",
    synopsisEn: "He was about to turn around when he glimpsed a young man whose face showed an emotion that, at first, he couldn't understand. He looked like someone who hadn't slept, who had been through difficult or painful hours. Suddenly Maigret reached for his back pocket. The wallet had vanished.",
    synopsisIt: "Fece per voltarsi, e intravide un giovane sul cui volto si leggeva un'emozione che, lì per lì, non riuscì a capire. Aveva l'aria di uno che non ha dormito, che è reduce da ore difficili. D'un tratto Maigret portò la mano alla tasca posteriore. Il portafoglio era sparito."
  },
  { 
    id: "48", 
    titleEn: "Maigret and the Nahour Case", 
    titleFr: "Maigret et l'affaire Nahour",
    titleIt: "Maigret e il caso Nahour",
    year: 1966, 
    publisher: "Presses Cité",
    synopsisEn: "He often encountered characters of that type, who feel at home in London, New York or Rome, take the plane like others take the metro, stay in luxury hotels. It's a sort of international freemasonry, not only of money, but of a certain lifestyle.",
    synopsisIt: "Gli capitava spesso di imbattersi in personaggi di quel tipo, che a Londra, New York o Roma si sentono come a casa propria, prendono l'aereo come gli altri prendono il métro, scendono in alberghi di lusso. È una sorta di massoneria internazionale, non solo del denaro, bensì di un certo stile di vita."
  },
  { 
    id: "49", 
    titleEn: "Maigret Hesitates", 
    titleFr: "Maigret hésite",
    titleIt: "Maigret è prudente",
    year: 1968, 
    publisher: "Presses Cité",
    synopsisEn: "'Mr. Maigret, you were wrong to come before receiving the second letter. Now everyone is on alert, which risks precipitating events. The crime can now be committed at any moment, and it will also be your fault.'",
    synopsisIt: "'Signor Maigret, ha sbagliato a venire prima di ricevere la seconda lettera. Adesso tutti sono in allarme, il che rischia di far precipitare gli eventi. Ormai il delitto può essere commesso da un momento all'altro, e sarà anche per colpa sua.'"
  },
  { 
    id: "50", 
    titleEn: "Maigret in Vichy", 
    titleFr: "Maigret à Vichy",
    titleIt: "Maigret a Vichy",
    year: 1968, 
    publisher: "Presses Cité",
    synopsisEn: "The inspector lit his pipe and leafed through the newspaper looking for the local news page. The sight of his own photo in two columns made him wrinkle his nose. 'MAIGRET INVESTIGATES?' Out of discretion, we had so far omitted to report to our readers the presence in Vichy of a celebrity...",
    synopsisIt: "Il commissario si accese la pipa e sfogliò il giornale in cerca della pagina dedicata alla cronaca locale. La vista di una sua foto su due colonne gli fece arricciare il naso. 'MAIGRET INDAGA?' Per discrezione, avevamo sinora omesso di segnalare ai nostri lettori la presenza a Vichy di una celebrità..."
  },
  { 
    id: "51", 
    titleEn: "Maigret and the Wine Merchant", 
    titleFr: "Maigret et le marchand de vin",
    titleIt: "Maigret e il produttore di vino",
    year: 1970, 
    publisher: "Presses Cité",
    synopsisEn: "'That man was a scoundrel, I told you and I repeat it, ready to sacrifice anyone to his ambition and his mania for greatness. I wonder if deep down he wasn't crazy. It's hard to believe that a sane man could behave as he did.'",
    synopsisIt: "'Quell'uomo era un farabutto, gliel'ho detto e lo ripeto, pronto a sacrificare chiunque alla sua ambizione e alla sua mania di grandezza. Tanto che mi chiedo se in fondo non fosse pazzo. È difficile credere che un uomo sano di mente possa comportarsi come faceva lui.'"
  },
  { 
    id: "52", 
    titleEn: "Maigret's Childhood Friend", 
    titleFr: "L'ami d'enfance de Maigret",
    titleIt: "L'amico d'infanzia di Maigret",
    year: 1968, 
    publisher: "Presses Cité",
    synopsisEn: "Who knows what had become of the other boys in his class... He hadn't seen anyone again. Why, of all of them, did he have to find precisely Florentin, and in such unpleasant circumstances?",
    synopsisIt: "Chissà che ne era degli altri ragazzi della sua classe... Non aveva più rivisto nessuno. Perché, fra tutti, doveva capitargli di ritrovare proprio Florentin, e in circostanze così spiacevoli?"
  },
  { 
    id: "53", 
    titleEn: "Maigret and the Loner", 
    titleFr: "Maigret et l'homme tout seul",
    titleIt: "Maigret e l'uomo solitario",
    year: 1971, 
    publisher: "Presses Cité",
    synopsisEn: "Above a camp bed covered with an old straw mattress was a completely dressed man who was clearly dead. His hobo clothing clashed with his face and hands. 'He looks like an old actor in the role of a bum' he murmured.",
    synopsisIt: "Sopra una branda di ferro coperta da un vecchio pagliericcio c'era un uomo completamente vestito e palesemente morto. L'abbigliamento da barbone strideva con il volto e le mani. 'Sembra un vecchio attore nel ruolo di un barbone' mormorò."
  },
  { 
    id: "54", 
    titleEn: "Maigret and the Killer", 
    titleFr: "Maigret et le tueur",
    titleIt: "Maigret e l'omicida",
    year: 1969, 
    publisher: "Presses Cité",
    synopsisEn: "Leaning over the railing, Mrs. Maigret watched her husband go down the stairs with a heavy step, a bit like watching a schoolboy going to face a difficult exam. She didn't know much more than the newspapers, but what the newspapers didn't know was with how much energy her husband strove to understand.",
    synopsisIt: "Sporgendosi dalla ringhiera, la signora Maigret guardava il marito scendere le scale con passo pesante un po' come avrebbe guardato uno scolaro che andava ad affrontare un esame difficile. Lei non ne sapeva molto di più dei giornali, ma quel che i giornali ignoravano era con quanta energia suo marito si sforzava di capire."
  },
  { 
    id: "55", 
    titleEn: "Maigret and the Madwoman", 
    titleFr: "La folle de Maigret",
    titleIt: "La pazza di Maigret",
    year: 1970, 
    publisher: "Presses Cité",
    synopsisEn: "She seemed even smaller as she trotted beside him. 'You see, Inspector, the most important thing is that you know I'm not crazy. I know how young people regard the elderly, and I am a very old woman.' 'You're eighty-six, right?'",
    synopsisIt: "Sembrava ancora più piccola mentre gli trotterellava accanto. 'Vede, commissario, la cosa più importante è che lei sappia che non sono pazza. So come i giovani considerano le persone anziane, e io sono una donna molto anziana.' 'Ha ottantasei anni, giusto?'"
  },
  { 
    id: "56", 
    titleEn: "Maigret and the Informer", 
    titleFr: "Maigret et l'indicateur",
    titleIt: "Maigret e l'informatore",
    year: 1971, 
    publisher: "Presses Cité",
    synopsisEn: "An informer from the underworld contacts Maigret with valuable information. But in the world of informers, nothing is ever simple, and every piece of information has its price.",
    synopsisIt: "Un informatore della malavita contatta Maigret con informazioni preziose. Ma nel mondo degli informatori nulla è mai semplice, e ogni informazione ha il suo prezzo."
  },
  { 
    id: "57", 
    titleEn: "Maigret and Monsieur Charles", 
    titleFr: "Maigret et M.Charles",
    titleIt: "Maigret e il signor Charles",
    year: 1972, 
    publisher: "Presses Cité",
    synopsisEn: "The last novel of the Maigret series. A wealthy notary disappears, and his wife comes to ask Maigret for help. A final investigation for the inspector, full of secrets and revelations.",
    synopsisIt: "L'ultimo romanzo della serie Maigret. Un ricco notaio scompare e sua moglie viene a chiedere aiuto a Maigret. Un'ultima indagine per il commissario, ricca di segreti e rivelazioni."
  },
];

// Short stories collections
export const maigretShortStories: MaigretBook[] = [
  { id: "s1", titleEn: "The Barge of the Two Hanged Men", titleFr: "La péniche aux deux pendus", titleIt: "La chiatta dei due impiccati", year: 1937 },
  { id: "s2", titleEn: "The Boulevard Beaumarchais Case", titleFr: "L'affaire du boulevard Beaumarchais", titleIt: "Il caso di boulevard Beaumarchais", year: 1937 },
  { id: "s3", titleEn: "The Open Window", titleFr: "La fenêtre ouverte", titleIt: "La finestra aperta", year: 1937 },
  { id: "s4", titleEn: "Monsieur Monday", titleFr: "Monsieur Lundi", titleIt: "Il signor Lunedì", year: 1937 },
  { id: "s5", titleEn: "Jeumont, 51 Minutes Stop!", titleFr: "Jeumont, 51 minutes d'arrêt!", titleIt: "Jeumont, 51 minuti d'arresto!", year: 1937 },
  { id: "s6", titleEn: "Death Penalty", titleFr: "Peine de mort", titleIt: "Pena di morte", year: 1937 },
  { id: "s7", titleEn: "Candle Tears", titleFr: "Les larmes de bougie", titleIt: "Lacrime di candela", year: 1937 },
  { id: "s8", titleEn: "Rue Pigalle", titleFr: "Rue Pigalle", titleIt: "Rue Pigalle", year: 1937 },
  { id: "s9", titleEn: "A Maigret Error", titleFr: "Un erreur de Maigret", titleIt: "Un errore di Maigret", year: 1937 },
  { id: "s10", titleEn: "Madame Maigret's Lover", titleFr: "L'amoureux de Madame Maigret", titleIt: "L'innamorato della signora Maigret", year: 1938 },
  { id: "s11", titleEn: "The Old Lady of Bayeux", titleFr: "La vieille dame de Bayeux", titleIt: "La vecchia signora di Bayeux", year: 1938 },
  { id: "s12", titleEn: "The Inn of the Drowned", titleFr: "L'auberge aux noyés", titleIt: "La locanda degli annegati", year: 1938 },
  { id: "s13", titleEn: "Stan the Killer", titleFr: "Stan le tueur", titleIt: "Stan l'assassino", year: 1938 },
];
