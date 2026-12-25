/* content.js: drinks, snacks, prices and words. Prices are samples. */
window.CONTENT = {
  name: 'Froth, in Tamil.',              // what the name means. Leave empty if there is nothing to tell.
  drinks: [
    { id: 'rose', name: 'Rose milk', ta: 'ரோஸ் மில்க்', price: 120, bg: '#F27BA5', ink: '#4A0D24', line: 'Cold, pink and a bit much. That is the point.', parts: ['Cold milk', 'Rose syrup', 'Two petals'] },
    { id: 'iced', name: 'Iced filter coffee', ta: 'ஐஸ் காபி', price: 160, bg: '#DB9A5B', ink: '#2E1005', line: 'Last night’s decoction over this morning’s milk.', parts: ['Strong decoction', 'Cold milk', 'Four cubes'] },
    { id: 'nannari', name: 'Nannari sarbath', ta: 'நன்னாரி சர்பத்', price: 110, bg: '#FF7A3D', ink: '#430F02', line: 'Root syrup, lime and ice. What we drank before cola.', parts: ['Nannari root', 'Lime', 'Crushed ice'] },
    { id: 'badam', name: 'Badam milk', ta: 'பாதாம் பால்', price: 140, bg: '#FFBE3D', ink: '#3E2100', line: 'Almonds, saffron, and nowhere to be.', parts: ['Ground almond', 'Saffron', 'Slow-boiled milk'] },
    { id: 'lime', name: 'Lime mint soda', ta: 'எலுமிச்சை சோடா', price: 120, bg: '#7ED08A', ink: '#06321A', line: 'For when it is 38 degrees and the auto had no fan.', parts: ['Fresh lime', 'Mint', 'Soda'] }
  ],
  hot: [
    { id: 'degree', name: 'Degree coffee', ta: 'டிகிரி காபி', price: 60, line: 'First decoction, undiluted milk, one long pull.' },
    { id: 'half', name: 'Light coffee', ta: 'லைட் காபி', price: 60, line: 'More milk than sense. Good for a second cup.' },
    { id: 'black', name: 'Black decoction', ta: 'கடும் காபி', price: 70, line: 'No milk, no sugar, no talking.' },
    { id: 'jaggery', name: 'Jaggery coffee', ta: 'கருப்பட்டி காபி', price: 75, line: 'Palm jaggery instead of sugar.' },
    { id: 'tea', name: 'Ginger tea', ta: 'இஞ்சி டீ', price: 50, line: 'Because somebody at the table always wants tea.' }
  ],
  bites: [
    { id: 'samosa', name: 'Samosa', ta: 'சமோசா', price: 50, line: 'Potato, peas, one green chilli.' },
    { id: 'biscuit', name: 'Chocolate cookie', ta: 'சாக்லேட் குக்கி', price: 90, line: 'Soft in the middle until about six.' },
    { id: 'cookie', name: 'Sesame biscuit', ta: 'எள் பிஸ்கட்', price: 40, line: 'Made for dipping. Count to two.' },
    { id: 'donut', name: 'Rose doughnuts', ta: 'ரோஸ் டோனட்', price: 130, line: 'A pair, because nobody shares one.' }
  ],
  moods: [
    { say: 'Just woke up', pick: 'degree', why: 'Hot, strong, and pulled until it stops burning.' },
    { say: 'Too hot out', pick: 'lime', why: 'Lime, mint and a lot of ice.' },
    { say: 'First date', pick: 'rose', why: 'Pink. Two straws on request. We will not stare.' },
    { say: 'Exam tomorrow', pick: 'black', why: 'You will be up anyway.' },
    { say: 'Boss said no', pick: 'badam', why: 'Warm almonds fix less than people say, but they fix some.' },
    { say: 'Need a nap', pick: 'iced', why: 'Cold decoction. You have about three hours.' },
    { say: 'Missing home', pick: 'nannari', why: 'It tastes like the bus stand in 1998.' }
  ],
  blend: [[0, 'All coffee. Bright, thin, gone in a minute.'], [10, 'A little chicory. The froth starts to stay.'], [20, 'Our house blend. Thick enough to hold a metre of air.'], [35, 'The way a lot of homes make it. Darker and sweeter.'], [50, 'Half chicory. Your grandfather’s cup.']],
  seats: [['By the window', 'Eight seats. The good ones for rain.'], ['The long table', 'Twelve seats, four plug points, no meetings after six.'], ['Standing counter', 'One coffee, two minutes, out.']]
};
