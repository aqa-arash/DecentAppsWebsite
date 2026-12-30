// Everything the website says. Edit here, then run: node build.mjs

export const site = {
  url: 'https://aqa-arash.github.io/DecentAppsWebsite/',
  donate: 'https://www.paypal.com/qrcodes/p2pqrc/2KUG8VN63RRNS',
  email: 'moradian.arash2@gmail.com', // where "Reach out" goes
};

// store: the Google Play address, once there is one. Empty shows "Coming to Google Play".
// shots: names in assets/img, always [file, description].
export const apps = [
  {
    id: 'pdf', name: 'Decent PDF', short: 'Scan, fill, sign and edit PDFs',
    title: 'Paperwork, done on your phone',
    intro: 'Scan it, fill it in, sign it, send it. Decent PDF does the everyday things with documents, and the documents never leave your phone.',
    store: '', needs: 'Android 8 or later',
    hero: [['pdf-home', 'The home screen with recent documents'], ['pdf-tools', 'All tools: merge, split, compress and more']],
    spots: [
      ['pdf-crop', 'A photographed page with its edges found', 'Scan with the camera', 'Take a photo of a page. The app finds the edges, straightens it and clears up shadows and faint text. It can also recognise the words, so you can search and copy them.'],
      ['pdf-sign', 'A rental agreement being filled in and signed', 'Fill in and sign', 'Type into forms, tick boxes, add dates and sign with your finger. If something in the document is wrong, change the text itself.'],
      ['pdf-redact', 'An invoice with a name blacked out', 'Black out for good', 'Cover names, account numbers or whole paragraphs before you share. The words are removed from the file, not just hidden behind a box.'],
    ],
    more: [
      ['Pages', ['Merge and split', 'Drag into any order', 'Rotate, crop, remove', 'Page numbers and headers', 'Booklets', 'Compress']],
      ['Reading', ['Search and bookmarks', 'Night mode', 'Read aloud', 'Highlights, notes and drawings', 'Compare two documents']],
      ['Protection', ['Locked folder', 'Passwords', 'Watermarks for ID copies', 'Digital signatures', 'Remove hidden data']],
      ['Order', ['Folders and favourites', 'Search inside documents', 'Backup and restore', '16 languages']],
    ],
    online: ['No internet', 'The app has no permission to go online. Your documents can’t be uploaded, even by mistake.'],
    note: 'Text recognition doesn’t read handwriting. Smart scan uses Google Play services; phones without it use the normal camera.',
  },
  {
    id: 'weather', name: 'Decent Weather', short: 'Many forecasts, blended into one',
    title: 'One forecast from many',
    intro: 'Weather services often disagree. Decent Weather asks several, checks who has been right near you, and blends them into one forecast.',
    store: '', needs: 'Android 8 or later',
    hero: [['weather-home', 'Today’s weather in Berlin with a wind warning and rain by the minute'], ['weather-widgets', 'Widgets in different sizes and styles']],
    spots: [
      ['weather-live', 'Rain radar and satellite clouds over Europe', 'Watch the rain come in', 'Live rain radar for Europe, the USA, Canada and Japan, and satellite clouds for the whole world. Where radar allows it, you see rain minute by minute.'],
      ['weather-compare', 'A graph with every forecast and the blended one', 'See how sure it is', 'Look at what each service says next to the blended forecast. When they agree, plan the picnic. When they don’t, take a jacket.'],
      ['weather-days', 'The forecast for the next two weeks', 'Up to 14 days ahead', 'Temperature and rain for the next two weeks, with an honest word about how far a forecast can be trusted.'],
    ],
    more: [
      ['Forecast', ['Next 48 hours', 'Official warnings', 'Air quality and UV', 'Pollen in Europe', 'Sun and moon']],
      ['Map', ['Temperature and rain', 'Wind and gusts', 'Clouds and pressure', 'Snow and storms', 'Three map styles']],
      ['Widgets', ['20 designs, nine styles', 'From tiny to full screen', 'Clocks with local time', 'Your colours and text size']],
      ['Your way', ['Move or hide any card', 'Optional rain alerts', 'Optional morning summary', '16 languages']],
    ],
    online: ['Online for the weather only', 'A forecast has to come from somewhere. The app asks public weather services directly and sends only the position of the town or map area you’re looking at. Nothing comes to me.'],
    note: 'Forecasts can be wrong. In dangerous weather, follow your local authorities.',
  },
  {
    id: 'cards', name: 'Decent Cards', short: 'Your business card, and everyone else’s',
    title: 'Never run out of business cards',
    intro: 'Design your card, hand it over with a code, and keep the cards you get in one place. The other person only needs a phone camera.',
    store: '', needs: 'Android 8 or later',
    hero: [['cards-mine', 'A business card shown on the phone'], ['cards-cards', 'A collection of business cards']],
    spots: [
      ['cards-design', 'Choosing a template for a card', 'Make it yours', 'Start from one of 68 templates and change the colours, typeface and logo. Add stickers, or use a photo of the card you already have.'],
      ['cards-send', 'A QR code that hands over the card', 'Hand it over with a code', 'Any phone camera can read it and save the contact, no app needed. If you both have Decent Cards, the whole card arrives, design included.'],
      ['cards-scan', 'A scanned paper card with the fields filled in', 'Scan the paper ones', 'Photograph a card and the app fills in name, company, phone and email. It marks what it isn’t sure about, and you check before anything is saved.'],
    ],
    more: [
      ['Design', ['68 templates', '294 stickers', 'Any colour', 'Your own texts and logo', 'Landscape or portrait']],
      ['Sharing', ['QR code', 'Phone to phone', 'As a picture', 'As a contact file']],
      ['Collecting', ['Scan codes and paper', 'Open pictures and PDFs', 'Groups and favourites', 'Notes on where you met']],
      ['Keeping', ['Save to phone contacts', 'Export the whole list', 'Backup and restore', '16 languages']],
    ],
    online: ['No internet', 'The app has no permission to go online. Your cards stay on your phone until you hand one over.'],
    note: 'Small or blurred print can be misread, so have a quick look before you save.',
  },
  {
    id: 'room-planner', name: 'Decent Room Planner', short: 'See what fits before you move it',
    title: 'Move the sofa without lifting it',
    intro: 'Draw your room to scale, put your furniture in and see what fits. On the plan, and in 3D.',
    store: '', needs: 'Android 8 or later, or any modern browser',
    web: 'https://aqa-arash.github.io/Room-Planner/',
    hero: [['room-planner-3d', 'A small studio in 3D'], ['room-planner-plan', 'The same studio as a floor plan']],
    spots: [
      ['room-planner-doors', 'A floor plan with all doors swung open', 'Will the door still open?', 'Swing open the room door and the wardrobe, unfold the sofa bed, and see whether anything is in the way. The planner points out what overlaps.'],
      ['room-planner-add', 'The list of furniture to add', 'Your furniture, your sizes', 'Pick from beds, sofas, desks, kitchen units and more, then type in the real measurements. Or create your own piece from scratch.'],
      ['room-planner-dark', 'The floor plan in dark mode', 'Light or dark', 'The planner follows your phone, so planning the bedroom at midnight doesn’t light up the whole bedroom.'],
    ],
    more: [
      ['Room', ['Walls of any length', 'Doors and windows', 'Radiators and columns', 'Measure any distance']],
      ['Furniture', ['Real sizes in centimetres', 'Turn, copy and lock', 'Fold and unfold', 'Import your own 3D models']],
      ['Ideas', ['Several designs per project', 'Compare layouts', 'Undo and redo', 'Save and share a copy']],
    ],
    online: ['No internet', 'The app asks for no permissions at all, not even to go online. In the browser, your designs stay on your device too.'],
    note: 'Walls are straight, and the checks help you plan. Measure once more before you buy.',
  },
  {
    id: 'office', name: 'Decent Office', short: 'Documents, spreadsheets, slides',
    title: 'The office, without the subscription',
    intro: 'Open, edit and save documents, spreadsheets and presentations on your phone or tablet. Word, Excel, PowerPoint and OpenDocument files included.',
    store: '', needs: 'Android 8 or later, phones and tablets',
    hero: [['office-word', 'A document with headings, a list and a table'], ['office-home', 'The home screen with recent files']],
    spots: [
      ['office-cell', 'A household budget with a chart', 'Spreadsheets that calculate', 'Formulas, charts, sorting and filters, in a layout made for thumbs. On a tablet you get the full layout, as on a computer.'],
      ['office-slide', 'A slide with a bar chart', 'Slides in your pocket', 'Fix the typo on slide three on the way to the meeting, then present straight from your phone.'],
      ['office-equation', 'The keyboard for writing equations', 'Equations without the pain', 'A keyboard made for maths, with fractions, roots and integrals. If you know LaTeX, type that instead.'],
    ],
    more: [
      ['Files', ['docx, xlsx, pptx', 'Old doc, xls, ppt', 'odt, ods, odp', 'rtf, txt, csv', 'Save as PDF']],
      ['Documents', ['Styles and tables', 'Comments', 'Tracked changes', 'Headers and footers']],
      ['Spreadsheets and slides', ['Formulas and charts', 'Sorting and filters', 'Present from the phone']],
      ['Careful', ['Saves by itself', 'Keeps a copy of the original', 'Never overwrites newer changes', '16 languages']],
    ],
    online: ['No internet', 'The app has no permission to go online. Your files stay where you keep them.'],
    note: 'Complex files from other programs can look slightly different, and two people can’t edit at the same time.',
  },
  {
    // solo: not one of the Decent family, shown separately
    id: 'segue', solo: true, name: 'Segue', short: 'A music player that mixes like a DJ',
    title: 'Songs end. The music doesn’t.',
    intro: 'Segue is a music player that mixes like a DJ. Pick a mood, press play, and the songs on your phone blend into each other on the beat.',
    store: '', needs: 'Android 7 or later',
    hero: [['segue-1', 'Two songs being mixed into each other'], ['segue-2', 'Moods to choose from: dance, happy, workout, chill and more']],
    spots: [
      ['segue-3', 'The player showing where the next mix starts', 'Every change on the beat', 'Segue listens to your songs and finds the best moment to change. Tempo and basslines line up, and a singer can carry on over the next beat.'],
      ['segue-4', 'Settings for how the next mix should sound', 'You decide how wild it gets', 'Clean, Club or Wild. Full songs or only the best parts. Switch off any trick you don’t like, and Segue learns your taste.'],
      ['segue-6', 'Playlists by mood and by artist', 'Playlists that fill themselves', 'By mood, artist, genre, decade or tempo, plus the songs you haven’t heard for a long time. Or write your own rules.'],
    ],
    more: [
      ['Moods', ['Dance, happy, workout', 'Chill, romantic, sad', 'Focus and sleep', 'Correct any song yourself']],
      ['Mixing', ['Nine DJ techniques', 'Mix now, whenever you like', 'Your playlists, your order', 'Or the order that flows best']],
      ['Player', ['Albums, artists, folders', 'Equalizer', 'Lyrics', 'Queue and sleep timer']],
      ['Library', ['Tidies names and tags', 'Never changes your files', 'Your own tags', 'Light, dark and black']],
    ],
    online: ['Works offline', 'Listening and mixing happen on your phone. Segue only goes online to look up lyrics, song details or covers, and only when you ask it to.'],
    note: 'Segue mixes music files on your phone, not songs from streaming services.',
  },
];
