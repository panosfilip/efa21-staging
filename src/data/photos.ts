/**
 * Photograph sets for page headers that have no subject of their own
 * (Ενημέρωση and its posts, Νομοθεσία, Επικοινωνία, the legal pages, 404).
 * Each set crossfades in PageHeader; the first photo is the LCP image.
 * Stock only; sources in assets/images/stock/credits.json.
 */
import type { Slide } from '../components/HeroSlides.astro';
import acropolis from '../../assets/images/stock/acropolis-golden-hour.jpg';
import parthenon from '../../assets/images/stock/parthenon.jpg';
import athenaNike from '../../assets/images/stock/athena-nike.jpg';
import tholos from '../../assets/images/stock/delphi-tholos.jpg';
import epidaurus from '../../assets/images/stock/epidaurus.jpg';
import sounion from '../../assets/images/stock/sounion.jpg';
import olympia from '../../assets/images/stock/olympia.jpg';
import knossos from '../../assets/images/stock/knossos.jpg';
import mycenae from '../../assets/images/stock/mycenae.jpg';
import delos from '../../assets/images/stock/delos.jpg';
import lindos from '../../assets/images/stock/lindos.jpg';
import caryatids from '../../assets/images/stock/erechtheion-caryatids.jpg';
import hephaisteion from '../../assets/images/stock/hephaisteion.jpg';
import acropolisMuseum from '../../assets/images/stock/acropolis-museum.jpg';
import sculpture from '../../assets/images/stock/museum-sculpture.jpg';

const photo = {
  acropolis: { src: acropolis, alt: 'Η Ακρόπολη της Αθήνας στη χρυσή ώρα', position: '55% 40%' },
  parthenon: { src: parthenon, alt: 'Ο Παρθενώνας στην Ακρόπολη της Αθήνας', position: '50% 50%' },
  athenaNike: { src: athenaNike, alt: 'Ο ναός της Αθηνάς Νίκης στην Ακρόπολη', position: '50% 40%' },
  tholos: { src: tholos, alt: 'Η Θόλος στο ιερό της Αθηνάς Προναίας στους Δελφούς', position: '50% 55%' },
  epidaurus: { src: epidaurus, alt: 'Το αρχαίο θέατρο της Επιδαύρου', position: '50% 50%' },
  sounion: { src: sounion, alt: 'Ο ναός του Ποσειδώνα στο Σούνιο', position: '50% 42%' },
  olympia: { src: olympia, alt: 'Οι κίονες του Φιλιππείου στην Αρχαία Ολυμπία', position: '50% 30%' },
  knossos: { src: knossos, alt: 'Η βόρεια είσοδος του ανακτόρου της Κνωσού', position: '50% 45%' },
  mycenae: { src: mycenae, alt: 'Ο ταφικός περίβολος και τα κυκλώπεια τείχη στις Μυκήνες', position: '50% 30%' },
  delos: { src: delos, alt: 'Ο αρχαιολογικός χώρος της Δήλου', position: '50% 50%' },
  lindos: { src: lindos, alt: 'Η ακρόπολη της Λίνδου στη Ρόδο', position: '50% 45%' },
  caryatids: { src: caryatids, alt: 'Οι Καρυάτιδες στο Ερέχθειο', position: '50% 40%' },
  hephaisteion: { src: hephaisteion, alt: 'Ο ναός του Ηφαίστου στην Αρχαία Αγορά', position: '50% 50%' },
  acropolisMuseum: { src: acropolisMuseum, alt: 'Το Μουσείο Ακρόπολης', position: '50% 50%' },
  sculpture: { src: sculpture, alt: 'Μαρμάρινες κεφαλές σε αίθουσα μουσείου', position: '50% 50%' },
} satisfies Record<string, Slide>;

export const headerPhotos = {
  enimerosi: [photo.acropolis, photo.parthenon, photo.athenaNike],
  nomothesia: [photo.olympia, photo.mycenae, photo.knossos],
  epikoinonia: [photo.sounion, photo.lindos, photo.delos],
  legal: [photo.tholos, photo.epidaurus, photo.delos],
  notFound: [photo.parthenon, photo.sounion, photo.knossos],
} satisfies Record<string, Slide[]>;

/**
 * One photograph per link of the wide mega menu, keyed by href. The alt is the
 * place, shown as the card's caption; the image itself is decorative there.
 */
export const menuPhotos: Record<string, Slide> = {
  '/enosi/poioi-eimaste/': photo.caryatids,
  '/enosi/anthropoi/': photo.acropolisMuseum,
  '/enosi/theseis/': photo.parthenon,
  '/klados/': photo.hephaisteion,
  '/klados/epaggelmatika-dikaiomata/': photo.epidaurus,
  '/klados/nomothesia/': photo.olympia,
  '/enimerosi/': photo.acropolis,
  '/enimerosi/anakoinoseis/': photo.athenaNike,
  '/enimerosi/arthra-nea/': photo.delos,
  '/enimerosi/dimosieumata/': photo.sculpture,
};
