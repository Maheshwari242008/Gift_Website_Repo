// Add a theme = add an entry. Styling is driven by CSS variables.
export const themes={
 birthday:{name:'Birthday Surprise',emoji:'🎂',bg:'linear-gradient(160deg,#fff1b8,#ffc2e2)',ink:'#5b2a86',accent:'#ff4d9d',card:'#fff',font:'Poppins',fx:['🎈','🎉','🎂','✨'],heading:'Happy Birthday',sample:'Make a wish, you deserve everything good.'},
 friends:{name:'Best Friend Forever',emoji:'👯',bg:'linear-gradient(160deg,#c9f3ff,#e5d1ff)',ink:'#1f3a6b',accent:'#7c4dff',card:'#fffdf2',font:'Caveat',fx:['⭐','💜','🌈','✌️'],heading:'To My Best Friend',sample:'Thanks for being my person.'},
 romantic:{name:'Romantic Love',emoji:'💘',bg:'linear-gradient(160deg,#ffd6e0,#e8b4d8)',ink:'#6d1b3d',accent:'#e11d65',card:'#fff7fa',font:'Playfair Display',fx:['💗','💖','🌹','✨'],heading:'A Little Something for You',sample:'You make every day softer.'},
 parents:{name:'Parents Appreciation',emoji:'🏡',bg:'linear-gradient(160deg,#ffe8c7,#f7c9a0)',ink:'#5a3418',accent:'#c2670e',card:'#fffaf2',font:'Playfair Display',fx:['🌻','🧡','🍂','✨'],heading:'Thank You, Always',sample:'Everything I am, I learned from you.'},
 sibling:{name:'Brother or Sister',emoji:'🤝',bg:'linear-gradient(160deg,#b8f5d8,#ffe27a)',ink:'#14532d',accent:'#f97316',card:'#fff',font:'Poppins',fx:['🎮','🍕','⚡','😄'],heading:'To My Favourite Sibling',sample:'Annoying you is my love language.'},
 anniversary:{name:'Anniversary Memories',emoji:'💍',bg:'linear-gradient(160deg,#1f1b3a,#4a2c5e)',ink:'#f6e7c8',accent:'#e9b44c',card:'#2c2547',font:'Playfair Display',fx:['✨','🥂','💛','🌟'],heading:'Our Story So Far',sample:'Every year with you is my favourite.'},
 rakhi:{name:'Raksha Bandhan',emoji:'🪢',bg:'linear-gradient(160deg,#ffcf6b,#ff7a59)',ink:'#6b1d0e',accent:'#b3122d',card:'#fff6e0',font:'Playfair Display',fx:['🪔','🪢','🌼','✨'],heading:'Happy Raksha Bandhan',sample:'A bond that grows stronger every year.'}
};
export const blank=(theme='romantic')=>({theme,data:{recipient:'',sender:'',occasion:'',title:'',greeting:'',letter:'',photos:[],timeline:[],cards:[],
 quiz:{q:'',choices:['','',''],answer:0,hint:'Not quite, try again! 😉',final:''},music:'',closing:'',specialDate:'',specialDateLabel:'Our special day',
 opening:{message:'Someone special has a surprise for you, {name}! 💖',countdown:true,celebration:true}}});
