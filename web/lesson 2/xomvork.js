// davaleba 1
// let book = {
//     title: "Harry Potter Philosopher's Stone",
//     author: "J. K. Rowling",
//     year: 1997,
//     pages: 223,
//     Read: true,


//     getInfo: function() {
//         return `სათაური: ${this.title}, ავტორი: ${this.author}, წელი: ${this.year}, გვერდები: ${this.pages}, წაკითხულია: ${this.isRead ? "კი" : "არა"}`;
//       }   
// }

// console.log(book.getInfo());


//davaleba2
let library = {
  books: [
    {
      title: "The Great Gatsby",
      author: "F. Scott fitzgerald",
      year: 1925,
      read: false,
    },
  ],
  addbook: function(title, author, year) {
    let newBook = {
        title: title,
        author: author,
        year: year,
        read: false,
    };
    this.books.unshift();
    return newbook;
  },
  findBookAuthor: function(author){
    let result = []
    for (let i = 0; i < this.books.length; i++){
     if (this.books[i].author == authors){
      result.push(this.books[i]);
     }
    }
  }
};

library.addbook("1984", "george orwell",1948);
console.assert.log(library.books)

