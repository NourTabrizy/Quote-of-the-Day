    const quotes = [
      { quote: "Be yourself; everyone else is already taken.", 
      author: "Oscar Wilde" },
      { quote: "A room without books is like a body without a soul.", 
      author: " Marcus Tullius Cicero" },
      { quote: "So many books, so little time.", 
      author: "Frank Zappa" },
      { quote: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", 
      author: "Albert Einstein" }
    ];

    const btn = document.getElementById("btn");
    const quote = document.getElementById("quote");
    const author = document.getElementById("author");

    btn.onclick = function() {
      const q = quotes[Math.floor(Math.random() * quotes.length)];
      quote.innerText = `"${q.quote}"`;
      author.innerText = `-- ${q.author}`;
    }