/* ==========================================================
   RETE POPOLARE — In evidenza
   Un riquadro giallo sotto l'apertura del sito, per una campagna
   o un appuntamento da mettere in primo piano per qualche giorno.
   Compare dalla data "dal" e sparisce da solo dopo la data "al".
   Se più blocchi sono attivi insieme, si vede il primo dell'elenco.
   Per toglierlo prima: cancellare il blocco o mettere al: una data passata.

   Campi:
   - dal, al     AAAA-MM-GG (inclusi)
   - etichetta   la scritta nella pillola: "Petizione · Bonus mamme"
   - titolo      il titolo grande
   - testo       una o due righe
   - bottone     { testo, link }  il bottone principale
   - secondario  { testo, link }  facoltativo
   - immagine    in assets/evidenza/ (facoltativa)
   ========================================================== */
window.RP_EVIDENZA = [
  {
    dal: "2026-12-04", al: "2027-01-31",
    etichetta: "Convivenza nazionale · Bologna",
    titolo: "Liberi, cioè al lavoro",
    testo: "Sabato 30 e domenica 31 gennaio 2027 al Camplus Bononia di Bologna: due giorni insieme per una proposta politica contro la stanchezza dell'Occidente. Le iscrizioni sono aperte; il programma definitivo seguirà a breve.",
    bottone: { testo: "Iscriviti", link: "https://rete-popolare.s2.yapla.com/it/event-135498" },
    immagine: "assets/evidenza/2027-01-convivenza-bologna.jpg"
  }
];
